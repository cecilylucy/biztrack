
from decimal import Decimal

from django.db import transaction
from rest_framework import serializers

from products.models import Product
from .models import Sale, SaleItem


class SaleItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(
        source='product.name',
        read_only=True
    )

    class Meta:
        model = SaleItem
        fields = [
            'id',
            'product',
            'product_name',
            'quantity',
            'unit_price',
            'subtotal'
        ]


class SaleSerializer(serializers.ModelSerializer):
    items = SaleItemSerializer(many=True, read_only=True)

    class Meta:
        model = Sale
        fields = [
            'id',
            'owner',
            'total_amount',
            'sale_date',
            'notes',
            'items'
        ]
        read_only_fields = fields


class SaleItemCreateSerializer(serializers.Serializer):
    product_id = serializers.IntegerField(min_value=1)
    quantity = serializers.IntegerField(min_value=1)


class SaleCreateSerializer(serializers.ModelSerializer):
    items = SaleItemCreateSerializer(many=True)

    class Meta:
        model = Sale
        fields = ['id', 'notes', 'items']

    def validate_items(self, items):
        if not items:
            raise serializers.ValidationError(
                "A sale must contain at least one product."
            )

        product_ids = [item['product_id'] for item in items]

        if len(product_ids) != len(set(product_ids)):
            raise serializers.ValidationError(
                "A product can only appear once in a sale."
            )

        request = self.context.get('request')

        if not request:
            raise serializers.ValidationError(
                "Unable to identify the business owner."
            )

        products = Product.objects.filter(
            id__in=product_ids,
            owner=request.user
        )

        found_ids = set(products.values_list('id', flat=True))
        missing_ids = set(product_ids) - found_ids

        if missing_ids:
            raise serializers.ValidationError(
                "One or more products do not exist or do not belong to your business."
            )

        return items

    @transaction.atomic
    def create(self, validated_data):
        items_data = validated_data.pop('items')
        owner = self.context['request'].user

        product_ids = [
            item['product_id'] for item in items_data
        ]

        # Lock selected products during the transaction.
        products = Product.objects.select_for_update().filter(
            id__in=product_ids,
            owner=owner
        )

        products_by_id = {
            product.id: product for product in products
        }

        # Check stock again inside the transaction.
        for item in items_data:
            product = products_by_id.get(item['product_id'])

            if product is None:
                raise serializers.ValidationError(
                    "A selected product is no longer available."
                )

            if product.quantity < item['quantity']:
                raise serializers.ValidationError({
                    'stock': (
                        f"Insufficient stock for {product.name}. "
                        f"Available: {product.quantity}, "
                        f"Requested: {item['quantity']}."
                    )
                })

        total_amount = Decimal('0.00')

        # Calculate the total using database product prices.
        for item in items_data:
            product = products_by_id[item['product_id']]
            subtotal = product.selling_price * item['quantity']
            total_amount += subtotal

        # Create the sale.
        sale = Sale.objects.create(
            owner=owner,
            total_amount=total_amount,
            notes=validated_data.get('notes', '')
        )

        # Create sale items and update inventory.
        for item in items_data:
            product = products_by_id[item['product_id']]
            quantity = item['quantity']

            subtotal = product.selling_price * quantity

            SaleItem.objects.create(
                sale=sale,
                product=product,
                quantity=quantity,
                unit_price=product.selling_price,
                subtotal=subtotal
            )

            product.quantity -= quantity
            product.save(update_fields=['quantity', 'updated_at'])

        return sale

    def to_representation(self, instance):
        return SaleSerializer(
            instance,
            context=self.context
        ).data
