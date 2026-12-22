from datetime import date
import uuid

from travella.domains.models.limit_models import AccountLimit
from travella.exceptions.business_exception import BusinessException


def _default_counts(type: AccountLimit.Type) -> int:
    return 100 if type == AccountLimit.Type.CHAT else 10


def _get_or_reset_limit(account_id: uuid, type: AccountLimit.Type) -> AccountLimit:
    limit = AccountLimit.objects.filter(account__id=account_id, type=type).first()
    if not limit:
        return create_new_limit(account_id, type)

    if limit.is_expired:
        limit.expire_date = date.today()
        limit.counts = _default_counts(type)
        limit.save()

    return limit


def check_limit(account_id: uuid, type: AccountLimit.Type):
    limit = _get_or_reset_limit(account_id, type)
    if limit.counts > 0:
        consume_limit(limit)
    else:
        raise BusinessException(f'Your {type.label.lower()} is 0. Limit will be reset tomorrow.')


def consume_limit(limit: AccountLimit):
    if limit.counts > 0:
        limit.counts = limit.counts - 1
        limit.save()


def create_new_limit(account_id: uuid, type: AccountLimit.Type) -> AccountLimit:
    limit = AccountLimit(
        account_id=account_id,
        type=type,
        expire_date=date.today(),
        counts=_default_counts(type),
    )
    limit.save()
    return limit


def get_limit_counts(account_id: uuid, type: AccountLimit.Type) -> int:
    return _get_or_reset_limit(account_id, type).counts
