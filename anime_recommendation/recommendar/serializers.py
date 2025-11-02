from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Anime, FavouriteAnime, WatchedAnime


class AnimeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Anime
        fields = "__all__"

class FavouriteAnimeSerializer(serializers.ModelSerializer):
    class Meta:
        model = FavouriteAnime
        fields = ['id', 'anime_id', 'user']
        read_only_fields = ['user']


class WatchedAnimeSerializer(serializers.ModelSerializer):
    class Meta:
        model = WatchedAnime
        fields = ['id', 'anime_id', 'user']
        read_only_fields = ['user']


class SignupSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = "__all__"

    def create(self, validated_data):
        user = User.objects.create_user(
            username = validated_data["username"],
            email =  validated_data.get('email', ''),
            password = validated_data["password"]
        )

        return user
