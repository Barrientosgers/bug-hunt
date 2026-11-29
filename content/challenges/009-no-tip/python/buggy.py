# tips.py: works out the tip at checkout. All money is in cents.
# `tip_percent` is what the customer picked. If they did not pick one, the value stays at its default, None.

DEFAULT_TIP_PERCENT = 15


def tip_cents(subtotal_cents, tip_percent=None):
    percent = tip_percent or DEFAULT_TIP_PERCENT
    return subtotal_cents * percent // 100


def total_with_tip_cents(subtotal_cents, tip_percent=None):
    return subtotal_cents + tip_cents(subtotal_cents, tip_percent)
