"""Prepare a live site. Runs on every deploy (see build.sh), so it must never undo changes made on the site."""
import os

from django.core.management import call_command
from django.core.management.base import BaseCommand, CommandError

from accounts.models import User
from catalog.models import Product


class Command(BaseCommand):
    help = "First deploy: load the catalog and sample shops. Creates the admin from ADMIN_USERNAME and ADMIN_PASSWORD."

    def handle(self, *args, **opts):
        if Product.objects.exists() and os.environ.get("RELOAD_CATALOG") != "1":
            self.stdout.write("Catalog is already there. Left as it is.")
        else:
            call_command("seed_kisankart", lock_demo=True, stdout=self.stdout)

        if User.objects.filter(is_superuser=True).exists():
            self.stdout.write("Admin account is already there.")
            return
        password = os.environ.get("ADMIN_PASSWORD", "")
        if len(password) < 12:
            raise CommandError("Set ADMIN_PASSWORD to a password of at least 12 characters.")
        username = os.environ.get("ADMIN_USERNAME") or "admin"
        User.objects.create_superuser(username, password=password, first_name="KisanKart Admin", role=User.Role.ADMIN)
        self.stdout.write(f"Admin account '{username}' created.")
