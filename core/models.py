from django.db import models


class StoredFile(models.Model):
    """An uploaded file kept in the database, for hosts that wipe their disk. Used by core.storage."""
    name = models.CharField(max_length=255, unique=True)
    data = models.BinaryField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
