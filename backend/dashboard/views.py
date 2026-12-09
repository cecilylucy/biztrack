from django.db import models
from django.db.models import Sum
from decimal import Decimal

from django.db.models import Sum
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from sales.models import Sale
from expenses.models import Expense
from products.models import Product


class DashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        # Sales summary
        sales = Sale.objects.filter(owner=user)
        total_sales = sales.aggregate(
            total=Sum('total_amount')
        )['total'] or Decimal('0.00')

        total_transactions = sales.count()

        # Expense summary
        expenses = Expense.objects.filter(owner=user)
        total_expenses = expenses.aggregate(
            total=Sum('amount')
        )['total'] or Decimal('0.00')

        # Profit calculation
        profit = total_sales - total_expenses

        # Inventory summary
        products = Product.objects.filter(owner=user)

        total_products = products.count()

        low_stock_products = products.filter(
            quantity__lte=models.F('low_stock_threshold')
        )

        return Response({
            'total_sales': total_sales,
            'total_expenses': total_expenses,
            'profit': profit,
            'total_transactions': total_transactions,
            'total_products': total_products,
            'low_stock_count': low_stock_products.count(),
            'low_stock_products': list(
                low_stock_products.values(
                    'id',
                    'name',
                    'quantity',
                    'low_stock_threshold'
                )
            )
        })
