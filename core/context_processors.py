from django.conf import settings


def site(request):
    return {"google_verification": settings.GOOGLE_SITE_VERIFICATION, "demo_site": settings.SHOW_DEMO_NOTICE}
