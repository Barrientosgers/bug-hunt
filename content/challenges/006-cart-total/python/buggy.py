# cart.py: adds up the cart at checkout. All money is in cents.
# An item looks like {"name": "Burger", "price_cents": 950, "quantity": 1}.


def cart_total_cents(items):
    total = 0
    for i in range(1, len(items)):
        total += items[i]["price_cents"] * items[i]["quantity"]
    return total
