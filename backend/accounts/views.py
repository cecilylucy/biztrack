
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import BusinessProfile
from .serializers import BusinessProfileSerializer


class BusinessProfileViewSet(viewsets.ModelViewSet):
    serializer_class = BusinessProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return BusinessProfile.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

