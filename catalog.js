window.CATALOG = {
  "users": {
    "label": "Utilisateurs",
    "icon": "user",
    "fields": [
      "id",
      "status",
      "country_code",
      "kyc_status",
      "phone_verified_at",
      "created_at",
      "updated_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN",
      "SUPPORT"
    ],
    "statuses": [
      "ACTIVE",
      "SUSPENDED",
      "DELETED"
    ]
  },
  "tests": {
    "label": "Tests",
    "icon": "test",
    "fields": [
      "id",
      "public_code",
      "status",
      "initiator_id",
      "recipient_user_id",
      "reward_amount",
      "service_fee_amount",
      "total_amount",
      "currency",
      "created_at",
      "expires_at",
      "completed_at",
      "archived_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN",
      "SUPPORT",
      "FINANCE"
    ],
    "statuses": [
      "DRAFT",
      "PAYMENT_PENDING",
      "FUNDED",
      "SENT",
      "SUCCESS",
      "FAILURE",
      "EXPIRED",
      "PAYOUT_PENDING",
      "REFUND_PENDING",
      "COMPLETED",
      "REFUNDED",
      "DISPUTED",
      "CANCELLED"
    ]
  },
  "invitations": {
    "label": "Invitations",
    "icon": "send",
    "fields": [
      "id",
      "test_id",
      "channel",
      "status",
      "created_at",
      "sent_at",
      "delivered_at",
      "opened_at",
      "accepted_at",
      "expires_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN",
      "SUPPORT"
    ],
    "statuses": [
      "CREATED",
      "QUEUED",
      "SENT",
      "DELIVERED",
      "FAILED",
      "OPENED",
      "ACCEPTED",
      "EXPIRED",
      "REVOKED"
    ]
  },
  "claims": {
    "label": "Réclamations",
    "icon": "gift",
    "fields": [
      "id",
      "test_id",
      "status",
      "identity_verified_at",
      "destination_verified_at",
      "authorized_at",
      "expires_at",
      "created_at",
      "updated_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN",
      "SUPPORT",
      "FINANCE"
    ],
    "statuses": [
      "PENDING_IDENTITY",
      "IDENTITY_VERIFIED",
      "DESTINATION_VERIFIED",
      "AUTHORIZED",
      "PAYOUT_PENDING",
      "PAID",
      "EXPIRED",
      "CANCELLED"
    ]
  },
  "payments": {
    "label": "Financements",
    "icon": "wallet",
    "fields": [
      "id",
      "test_id",
      "provider",
      "status",
      "amount",
      "currency",
      "service_fee_amount",
      "provider_fee_amount",
      "provider_reference",
      "failure_code",
      "confirmed_at",
      "created_at",
      "updated_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN",
      "FINANCE"
    ],
    "statuses": [
      "CREATED",
      "PENDING",
      "SUCCEEDED",
      "FAILED",
      "EXPIRED",
      "CANCELLED",
      "REQUIRES_REVIEW"
    ]
  },
  "deposits": {
    "label": "Dépôts pawaPay",
    "icon": "arrow-down",
    "fields": [
      "id",
      "payment_id",
      "correspondent",
      "initiation_status",
      "attempt_count",
      "last_error_code",
      "last_attempt_at",
      "accepted_at",
      "created_at",
      "updated_at"
    ],
    "status": "initiation_status",
    "roles": [
      "SUPER_ADMIN",
      "FINANCE"
    ],
    "statuses": [
      "RESERVED",
      "SENDING",
      "ACCEPTED",
      "UNCERTAIN",
      "REJECTED"
    ]
  },
  "payouts": {
    "label": "Versements",
    "icon": "arrow-up",
    "fields": [
      "id",
      "test_id",
      "status",
      "provider",
      "operator",
      "amount_gross",
      "amount_net",
      "currency",
      "provider_reference",
      "failure_code",
      "confirmed_at",
      "created_at",
      "updated_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN",
      "FINANCE"
    ],
    "statuses": [
      "CREATED",
      "PENDING",
      "SUCCEEDED",
      "FAILED",
      "CANCELLED",
      "REQUIRES_REVIEW"
    ]
  },
  "refunds": {
    "label": "Remboursements",
    "icon": "refresh",
    "fields": [
      "id",
      "test_id",
      "payment_id",
      "provider",
      "operator",
      "status",
      "amount",
      "currency",
      "reason",
      "provider_reference",
      "confirmed_at",
      "created_at",
      "updated_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN",
      "FINANCE"
    ],
    "statuses": [
      "CREATED",
      "PENDING",
      "SUCCEEDED",
      "FAILED",
      "CANCELLED",
      "REQUIRES_REVIEW"
    ]
  },
  "ledger": {
    "label": "Comptabilité",
    "icon": "book",
    "fields": [
      "id",
      "type",
      "currency",
      "test_id",
      "payment_id",
      "payout_id",
      "refund_id",
      "created_at"
    ],
    "status": null,
    "roles": [
      "SUPER_ADMIN",
      "FINANCE"
    ]
  },
  "entries": {
    "label": "Écritures comptables",
    "icon": "book",
    "fields": [
      "id",
      "transaction_id",
      "account_id",
      "side",
      "amount",
      "currency",
      "created_at"
    ],
    "status": null,
    "roles": [
      "SUPER_ADMIN",
      "FINANCE"
    ]
  },
  "reconciliation": {
    "label": "Réconciliation",
    "icon": "check",
    "fields": [
      "id",
      "run_id",
      "payment_id",
      "payout_id",
      "refund_id",
      "break_type",
      "amount_expected",
      "amount_actual",
      "currency",
      "status",
      "created_at",
      "resolved_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN",
      "FINANCE"
    ],
    "statuses": [
      "OPEN",
      "INVESTIGATING",
      "RESOLVED",
      "IGNORED"
    ]
  },
  "approvals": {
    "label": "Validations",
    "icon": "shield",
    "fields": [
      "id",
      "action",
      "target_type",
      "target_id",
      "requester_id",
      "approver_id",
      "amount",
      "currency",
      "status",
      "created_at",
      "decided_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN",
      "FINANCE"
    ],
    "statuses": [
      "PENDING",
      "APPROVED",
      "REJECTED",
      "CANCELLED"
    ]
  },
  "tickets": {
    "label": "Support",
    "icon": "message",
    "fields": [
      "id",
      "reference",
      "user_id",
      "test_id",
      "assigned_admin_id",
      "status",
      "priority",
      "created_at",
      "updated_at",
      "resolved_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN",
      "SUPPORT"
    ],
    "statuses": [
      "OPEN",
      "PENDING_USER",
      "PENDING_INTERNAL",
      "RESOLVED",
      "CLOSED"
    ]
  },
  "disputes": {
    "label": "Litiges",
    "icon": "flag",
    "fields": [
      "id",
      "test_id",
      "reason_code",
      "status",
      "due_at",
      "created_at",
      "resolved_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN",
      "SUPPORT",
      "FINANCE"
    ],
    "statuses": [
      "OPEN",
      "INVESTIGATING",
      "WAITING_USER",
      "WAITING_PROVIDER",
      "RESOLVED",
      "REJECTED",
      "CLOSED"
    ]
  },
  "outbox": {
    "label": "Automatisation",
    "icon": "activity",
    "fields": [
      "id",
      "event_type",
      "aggregate_type",
      "aggregate_id",
      "status",
      "attempts",
      "available_at",
      "published_at",
      "created_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN"
    ],
    "statuses": [
      "PENDING",
      "PROCESSING",
      "PUBLISHED",
      "FAILED"
    ]
  },
  "webhooks": {
    "label": "Webhooks",
    "icon": "activity",
    "fields": [
      "id",
      "provider",
      "event_type",
      "signature_verified",
      "payment_id",
      "payout_id",
      "refund_id",
      "received_at",
      "processed_at"
    ],
    "status": null,
    "roles": [
      "SUPER_ADMIN",
      "FINANCE"
    ]
  },
  "countries": {
    "label": "Pays",
    "icon": "globe",
    "fields": [
      "code",
      "name",
      "default_currency",
      "min_reward_amount",
      "enabled",
      "updated_at"
    ],
    "status": null,
    "roles": [
      "SUPER_ADMIN"
    ]
  },
  "fees": {
    "label": "Tarifs",
    "icon": "settings",
    "fields": [
      "id",
      "name",
      "country_code",
      "currency",
      "provider",
      "operation_type",
      "fixed_amount",
      "rate_bps",
      "version",
      "active",
      "effective_from",
      "effective_to",
      "created_at"
    ],
    "status": null,
    "roles": [
      "SUPER_ADMIN",
      "FINANCE"
    ]
  },
  "admins": {
    "label": "Administrateurs",
    "icon": "shield",
    "fields": [
      "id",
      "display_name",
      "status",
      "last_login_at",
      "created_at"
    ],
    "status": "status",
    "roles": [
      "SUPER_ADMIN"
    ],
    "statuses": [
      "ACTIVE",
      "SUSPENDED",
      "DISABLED"
    ]
  },
  "audit": {
    "label": "Journal d’audit",
    "icon": "list",
    "fields": [
      "id",
      "actor_type",
      "admin_user_id",
      "action",
      "target_type",
      "target_id",
      "created_at"
    ],
    "status": null,
    "roles": [
      "SUPER_ADMIN"
    ]
  }
};
