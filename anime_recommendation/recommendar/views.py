# views.py
from rest_framework import viewsets, permissions, status
from .models import FavouriteAnime, WatchedAnime
from .serializers import FavouriteAnimeSerializer, WatchedAnimeSerializer, SignupSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.decorators import action


class FavouriteAnimeViewSet(viewsets.ModelViewSet):
    serializer_class = FavouriteAnimeSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # ✅ Access the request properly
        print("Favourite GET request by:", self.request.user)
        return FavouriteAnime.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # ✅ Check incoming data from frontend
        print("Received Favourite POST data:", self.request.data)
        serializer.save(user=self.request.user)

    @action(detail=False, methods=['delete'], url_path='remove-by-anime-id')
    def remove_by_anime_id(self, request):
        anime_id = request.data.get('anime_id')
        if not anime_id:
            return Response({"error": "anime_id is required"}, status=status.HTTP_400_BAD_REQUEST)

        deleted, _ = FavouriteAnime.objects.filter(user=request.user, anime_id=anime_id).delete()

        if deleted:
            return Response({"message": "Deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
        else:
            return Response({"error": "Anime not found"}, status=status.HTTP_404_NOT_FOUND)

    @action(detail=False, methods=["get"], url_path="check")
    def check_favourite(self, request):
        anime_id = request.query_params.get("anime_id")
        exists = FavouriteAnime.objects.filter(user=request.user, anime_id=anime_id).exists()
        return Response({"favourite": exists})

class WatchedAnimeViewSet(viewsets.ModelViewSet):
    serializer_class = WatchedAnimeSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        print("Watched GET request by:", self.request.user)
        return WatchedAnime.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        print("Received Watched POST data:", self.request.data)
        serializer.save(user=self.request.user)


    @action(detail=False, methods=['delete'], url_path='remove-by-anime-id')
    def remove_by_anime_id(self, request):
        anime_id = request.data.get('anime_id')
        if not anime_id:
            return Response({"error": "anime_id is required"}, status=status.HTTP_400_BAD_REQUEST)

        deleted, _ = WatchedAnime.objects.filter(user=request.user, anime_id=anime_id).delete()

        if deleted:
            return Response({"message": "Deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
        else:
            return Response({"error": "Anime not found"}, status=status.HTTP_404_NOT_FOUND)

    @action(detail=False, methods=["get"], url_path="check")
    def check_watched(self, request):
        anime_id = request.query_params.get("anime_id")
        exists = WatchedAnime.objects.filter(user=request.user, anime_id=anime_id).exists()
        return Response({"watched": exists})




class SignupView(APIView):
    permission_classes = [AllowAny]  # 👈 allow anyone to access this view

    def post(self, request):
        serializer = SignupSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "User created successfully"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
