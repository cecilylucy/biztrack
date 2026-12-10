
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from accounts.views import BusinessProfileViewSet
from products.views import CategoryViewSet, ProductViewSet
from expenses.views import ExpenseViewSet, ExpenseCategoryViewSet
from sales.views import SaleViewSet


router = DefaultRouter()

router.register('business', BusinessProfileViewSet, basename='business')
router.register('categories', CategoryViewSet, basename='categories')
router.register('products', ProductViewSet, basename='products')
router.register('expenses', ExpenseViewSet, basename='expenses')

router.register(
    'expense-categories',
    ExpenseCategoryViewSet,
    basename='expense-categories'
)

router.register('sales', SaleViewSet, basename='sales')


urlpatterns = [
    path('auth/', include('accounts.urls')),
    path('', include(router.urls)),
]
