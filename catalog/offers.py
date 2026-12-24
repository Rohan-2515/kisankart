from django.db.models import Count, Min, Q
from django.db.models.functions import Coalesce


def offers(listings):
    """Annotations for what can be bought now. `listings` is the path to Listing, such as "listings".

    A real shop's price always goes before a sample shop's. real_shops is 0 when only sample shops have it.
    """
    open_ = Q(**{f"{listings}__shop__is_approved": True, f"{listings}__stock__gt": 0})
    real = open_ & Q(**{f"{listings}__shop__is_demo": False})
    price = f"{listings}__price"
    return {
        "best_price": Coalesce(Min(price, filter=real), Min(price, filter=open_)),
        "real_shops": Count(listings, filter=real),
        "shop_count": Count(listings, filter=open_),
    }
