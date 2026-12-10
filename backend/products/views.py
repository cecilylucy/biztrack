
from django.db import models
from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticated

from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer


class CategoryViewSet(viewsets.ModelViewSet):
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name']
    ordering_fields = ['name', 'created_at']
    ordering = ['name']

    def get_queryset(self):
        return Category.objects.filter(
            owner=self.request.user
        )

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class ProductViewSet(viewsets.ModelViewSet):
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated]

    filter_backends = [filters.SearchFilter, filters.OrderingFilter]

    search_fields = [
        'name',
        'description',
        'category__name'
    ]

    ordering_fields = [
        'name',
        'buying_price',
        'selling_price',
        'quantity',
        'created_at'
    ]

    ordering = ['-created_at']

    def get_queryset(self):
        queryset = Product.objects.filter(
            owner=self.request.user
        ).select_related('category')

        low_stock = self.request.query_params.get('low_stock')

        if low_stock == 'true':
            queryset = queryset.filter(
                quantity__lte=models.F('low_stock_threshold')
            )

        return queryset

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
