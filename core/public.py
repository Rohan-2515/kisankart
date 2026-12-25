"""Small public addresses: uploaded files, the host's health check and robots.txt."""
import mimetypes

from django.core.exceptions import SuspiciousFileOperation
from django.core.files.storage import default_storage
from django.http import FileResponse, Http404, HttpResponse
from django.views.decorators.cache import cache_control
from django.views.decorators.http import require_GET

from diagnosis.models import CheckedPhoto

IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}


@require_GET
@cache_control(private=True, max_age=3600)
def stored_file(request, name):
    """Product photos are public. A farmer's crop photo is only for that farmer and the admin."""
    if not name.startswith("products/"):
        user = request.user
        if not user.is_authenticated:
            raise Http404
        if not user.is_site_admin and not CheckedPhoto.objects.filter(image=name, check_run__user=user).exists():
            raise Http404
    try:
        file = default_storage.open(name)
    except (OSError, SuspiciousFileOperation):
        raise Http404
    kind = mimetypes.guess_type(name)[0]
    # Anything that is not a plain picture is downloaded, never shown as a page of this site.
    return FileResponse(file, content_type=kind if kind in IMAGE_TYPES else "application/octet-stream",
                        as_attachment=kind not in IMAGE_TYPES)


@require_GET
def healthz(request):
    return HttpResponse("ok", content_type="text/plain")


@require_GET
def robots(request):
    return HttpResponse("User-agent: *\nDisallow: /panel/\nDisallow: /django-admin/\nDisallow: /accounts/\n"
                        "Disallow: /orders/\nDisallow: /*?*s=\n\n"
                        f"Sitemap: {request.build_absolute_uri('/sitemap.xml')}\n", content_type="text/plain")
