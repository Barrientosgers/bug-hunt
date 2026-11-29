# promos.py: applies a promo to a restaurant's menu at checkout.
# A menu is a list of items like {"name": "Burger", "price_cents": 1000}.


def apply_promo(menu, percent_off):
    for item in menu:
        item["price_cents"] = item["price_cents"] * (100 - percent_off) // 100
    return menu
