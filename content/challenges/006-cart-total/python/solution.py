# cart.py: adds up the cart at checkout. All money is in cents.
# An item looks like {"name": "Burger", "price_cents": 950, "quantity": 1}.


def cart_total_cents(items):
    total = 0
    for item in items:
        quantity = item.get("quantity", 1)  # no quantity filled in means 1
        total += item["price_cents"] * quantity
    return total
