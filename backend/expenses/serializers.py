
from rest_framework import serializers
from .models import Expense, ExpenseCategory


class ExpenseCategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = ExpenseCategory
        fields = '__all__'
        read_only_fields = ['owner']


class ExpenseSerializer(serializers.ModelSerializer):

    category_name = serializers.CharField(
        source='category.name',
        read_only=True
    )

    class Meta:
        model = Expense
        fields = '__all__'
        read_only_fields = ['owner', 'created_at']

    def validate_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "Expense amount must be greater than zero."
            )
        return value

    def validate_category(self, category):
        if category is not None:
            request = self.context.get('request')

            if request and category.owner != request.user:
                raise serializers.ValidationError(
                    "You cannot use another business owner's category."
                )

        return category
