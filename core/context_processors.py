from django.conf import settings


def demo_site(request):
    return {"demo_site": settings.SHOW_DEMO_NOTICE}
