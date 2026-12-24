import json
from datetime import timedelta

from django.conf import settings
from django.http import JsonResponse
from django.utils import timezone
from django.views.decorators.http import require_GET, require_POST

from . import bot
from .models import ChatMessage
from .safety import LANGUAGES, urgent_kind

MAX_QUESTION = 600


def _error(message, status):
    return JsonResponse({"error": message}, status=status)


def _visible(user):
    return ChatMessage.objects.filter(user=user, cleared=False)


def _last(user, n):
    return list(_visible(user).order_by("-created_at", "-pk")[:n])[::-1]


@require_POST
def ask(request):
    try:
        body = json.loads(request.body)
        question, lang = str(body["text"]).strip(), body.get("lang")
    except (ValueError, KeyError, TypeError):
        return _error("Sawaal samajh nahi aaya. Phir se likhein.", 400)
    lang = lang if lang in LANGUAGES else "hinglish"
    if not question:
        return _error("Pehle apna sawaal likhein ya bolein.", 400)
    if len(question) > MAX_QUESTION:
        return _error(f"Sawaal bahut lamba hai. {MAX_QUESTION} akshar se chhota likhein.", 400)

    # Emergencies come first: no login, no limit, no AI needed. They are not stored.
    kind = urgent_kind(question)
    if kind:
        return JsonResponse(bot.urgent_json(kind, lang))

    if not request.user.is_authenticated:
        return _error("Sawaal poochne ke liye pehle log in karein.", 401)
    since = timezone.now() - timedelta(days=1)
    used = ChatMessage.objects.filter(user=request.user, role="user", created_at__gte=since).count()
    if used >= settings.CHATBOT_DAILY_LIMIT:
        return _error("Aaj ke sawaalon ki limit poori ho gayi. Kal phir poochein, ya Kisan Call Centre "
                      "1800-180-1551 par call karein (subah 6 se raat 10, free).", 429)
    try:
        text, data = bot.ask(question, _last(request.user, bot.HISTORY), lang)
    except bot.BotError as e:
        return _error(str(e), 503)
    if data.get("urgent"):
        return JsonResponse(bot.urgent_json(data["urgent"], lang))
    ChatMessage.objects.create(user=request.user, role="user", text=question)
    return JsonResponse(bot.as_json(ChatMessage.objects.create(
        user=request.user, role="assistant", text=text, data=data)))


@require_GET
def history(request):
    if not request.user.is_authenticated:
        return JsonResponse({"messages": []})
    return JsonResponse({"messages": [bot.as_json(m) for m in _last(request.user, 20)]})


@require_POST
def clear(request):
    if request.user.is_authenticated:
        _visible(request.user).update(text="", data={}, cleared=True)
    return JsonResponse({"ok": True})
