
from django.contrib import admin

from .models import Category, Product


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'owner', 'created_at']
    search_fields = ['name', 'owner__username']
    list_filter = ['created_at']


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = [
        'name',
        'owner',
        'category',
        'buying_price',
        'selling_price',
        'quantity',
        'low_stock_threshold'
    ]

    search_fields = ['name', 'owner__username']
    list_filter = ['category', 'created_at']
