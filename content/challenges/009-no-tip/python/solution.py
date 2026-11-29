# tips.py: works out the tip at checkout. All money is in cents.
# `tip_percent` is what the customer picked. If they did not pick one, the value stays at its default, None.

DEFAULT_TIP_PERCENT = 15


def tip_cents(subtotal_cents, tip_percent=None):
    if tip_percent is None:
        tip_percent = DEFAULT_TIP_PERCENT
    percent = max(tip_percent, 0)
    return subtotal_cents * percent // 100


def total_with_tip_cents(subtotal_cents, tip_percent=None):
    return subtotal_cents + tip_cents(subtotal_cents, tip_percent)
