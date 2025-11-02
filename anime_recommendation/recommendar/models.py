from django.db import models
from django.contrib.auth.models import User
# Create your models here.

class Genres(models.Model):
    name = models.CharField(max_length=100, unique=True)


    def __str__(self):
        return self.name


class FavouriteAnime(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    anime_id = models.IntegerField()
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'anime_id')

    def __str__(self):
        return f"{self.user.username} -> {self.anime.field}"

class WatchedAnime(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    anime_id = models.IntegerField()
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'anime_id')

    def __str__(self):
        return f"{self.user.username} -> {self.anime.field}"



class Anime(models.Model):
    mal_id = models.IntegerField(primary_key=True)
    title = models.CharField(max_length=255)
    synopsis = models.TextField(blank=True, null=True)
    score = models.FloatField(blank=True, null=True)
    url = models.URLField(blank=True, null=True)
    image_url = models.URLField(blank=True, null=True)
    combined = models.TextField(blank=True, null=True)


    genres = models.ManyToManyField(Genres, related_name="anime")


    def __str__(self):
        return self.title
