
from rest_framework import serializers

from .models import Category, Product


class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = '__all__'
        read_only_fields = ['owner', 'created_at']

    def validate_name(self, value):
        owner = self.context['request'].user

        existing = Category.objects.filter(
            owner=owner,
            name__iexact=value.strip()
        )

        if self.instance:
            existing = existing.exclude(pk=self.instance.pk)

        if existing.exists():
            raise serializers.ValidationError(
                "You already have a category with this name."
            )

        return value.strip()


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source='category.name',
        read_only=True,
        default=None
    )

    is_low_stock = serializers.BooleanField(read_only=True)

    potential_profit = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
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

    def validate_category(self, value):
        if value is None:
            return value

        request = self.context['request']

        if value.owner != request.user:
            raise serializers.ValidationError(
                "You cannot use another user's category."
            )

        return value

    def validate(self, attrs):
        buying_price = attrs.get(
            'buying_price',
            getattr(self.instance, 'buying_price', None)
        )

        selling_price = attrs.get(
            'selling_price',
            getattr(self.instance, 'selling_price', None)
        )

        if buying_price is not None and buying_price < 0:
            raise serializers.ValidationError({
                'buying_price': 'Buying price cannot be negative.'
            })

        if selling_price is not None and selling_price < 0:
            raise serializers.ValidationError({
                'selling_price': 'Selling price cannot be negative.'
            })

        return attrs
