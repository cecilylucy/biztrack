
from rest_framework import serializers
from .models import Category, Product


class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = '__all__'
        read_only_fields = ['owner', 'created_at']


class ProductSerializer(serializers.ModelSerializer):

    category_name = serializers.CharField(
        source='category.name',
        read_only=True
    )

    class Meta:
        model = Product
        fields = '__all__'
        read_only_fields = [
            'owner',
            'created_at',
            'updated_at'
        ]

    def validate_category(self, category):
        """Ensure a product uses a category owned by the user."""

        if category is not None:
            request = self.context.get('request')

            if request and category.owner != request.user:
                raise serializers.ValidationError(
                    "You cannot use another business owner's category."
                )

        return category

    def validate_buying_price(self, value):
        if value < 0:
            raise serializers.ValidationError(
                "Buying price cannot be negative."
            )
        return value

    def validate_selling_price(self, value):
        if value < 0:
            raise serializers.ValidationError(
                "Selling price cannot be negative."
            )
        return value
