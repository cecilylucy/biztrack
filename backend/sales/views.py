
from rest_framework import mixins, viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Sale
from .serializers import SaleSerializer, SaleCreateSerializer


class SaleViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.CreateModelMixin,
    viewsets.GenericViewSet
):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Sale.objects.filter(
            owner=self.request.user
        ).prefetch_related('items__product')

    def get_serializer_class(self):
        if self.action == 'create':
            return SaleCreateSerializer

        return SaleSerializer
