from django.core.files.base import ContentFile
from django.core.files.storage import Storage
from django.urls import reverse
from django.utils.deconstruct import deconstructible

from .models import StoredFile


@deconstructible
class DatabaseStorage(Storage):
    """Keeps uploads in the database. Fine for small photos; use object storage if they become many."""

    def _open(self, name, mode="rb"):
        try:
            return ContentFile(bytes(StoredFile.objects.get(name=name).data), name=name)
        except StoredFile.DoesNotExist:
            raise FileNotFoundError(name)

    def _save(self, name, content):
        content.seek(0)
        StoredFile.objects.create(name=name, data=content.read())
        return name

    def exists(self, name):
        return StoredFile.objects.filter(name=name).exists()

    def delete(self, name):
        StoredFile.objects.filter(name=name).delete()

    def size(self, name):
        return len(self.open(name).read())

    def url(self, name):
        return reverse("stored_file", args=[name])
