// Auto-generated - do not edit manually

import type { INodeProperties } from 'n8n-workflow';

export const billingProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: [
					'billing'
				]
			}
		},
		options: [
			{
				name: 'Get CDN Usage',
				value: 'api.organization.billing.cdn.usage.get',
				action: 'Get CDN Usage',
				description: '**Required scopes:** `billing` (Read only).\n\nReturns the Content Delivery usage in the period, per day or month and per project, and the usage that is not billed yet. CDN usage is collected per day in UTC, so it is counted for every day the period touches.\n\n__Note:__ Available for organization admins only',
				routing: {
					request: {
						method: 'GET',
						url: '=/organization/billing/cdn/usage'
					}
				}
			},
			{
				name: 'Get Crowdin Credits Usage',
				value: 'api.organization.billing.credits.usage.get',
				action: 'Get Crowdin Credits Usage',
				description: '**Required scopes:** `billing` (Read only).\n\nReturns the Crowdin Credits spent on machine translation, AI, and by applications in the period, in total, per provider, and per day or month with a breakdown by provider. The current balance is `creditBalance` in [Get Billing Subscription](#operation/api.organization.billing.subscription.get). Machine translation spending is recorded per day, so it is counted for every day the period touches.\n\n__Note:__ Available for organization admins only',
				routing: {
					request: {
						method: 'GET',
						url: '=/organization/billing/credits/usage'
					}
				}
			},
			{
				name: 'List Billing Payments',
				value: 'api.organization.billing.payments.getMany',
				action: 'List Billing Payments',
				description: '**Required scopes:** `billing` (Read only).\n\nReturns the completed payments of the organization, newest first, with links to their invoices: subscription payments, app subscriptions, and Crowdin Credits top-ups. A refund is listed as a payment with a negative amount.\n\n__Note:__ Available for organization admins only',
				routing: {
					request: {
						method: 'GET',
						url: '=/organization/billing/payments'
					},
					send: {
						paginate: '={{$parameter["returnAll"]}}'
					},
					output: {
						postReceive: [
							{
								type: 'rootProperty',
								enabled: '={{!$parameter["returnAll"]}}',
								properties: {
									property: 'data'
								}
							}
						]
					}
				}
			},
			{
				name: 'Get Billing Settings',
				value: 'api.organization.billing.settings.get',
				action: 'Get Billing Settings',
				description: '**Required scopes:** `billing` (Read only).\n\nReturns the additional emails that get the reminders before an annual subscription expires, and the balance warning thresholds.\n\n__Note:__ Available for organization admins only',
				routing: {
					request: {
						method: 'GET',
						url: '=/organization/billing/settings'
					}
				}
			},
			{
				name: 'Get Billing Subscription',
				value: 'api.organization.billing.subscription.get',
				action: 'Get Billing Subscription',
				description: '**Required scopes:** `billing` (Read only).\n\nReturns the current plan, the subscription status and payment method, the Crowdin Credits and promotional credits balances, and the plan quotas with their usage. Use it as the source of the plan limits currently in effect: the quotas include granular limits, which the `plan` of [Get Organization](#operation/api.organization.get) does not reflect.\n\n__Note:__ Available for organization admins only',
				routing: {
					request: {
						method: 'GET',
						url: '=/organization/billing/subscription'
					}
				}
			}
		],
		default: 'api.organization.billing.cdn.usage.get'
	},
	{
		displayName: 'GET /organization/billing/cdn/usage',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'billing'
				],
				operation: [
					'api.organization.billing.cdn.usage.get'
				]
			}
		}
	},
	{
		displayName: 'GET /organization/billing/credits/usage',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'billing'
				],
				operation: [
					'api.organization.billing.credits.usage.get'
				]
			}
		}
	},
	{
		displayName: 'GET /organization/billing/payments',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'billing'
				],
				operation: [
					'api.organization.billing.payments.getMany'
				]
			}
		}
	},
	{
		displayName: 'GET /organization/billing/settings',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'billing'
				],
				operation: [
					'api.organization.billing.settings.get'
				]
			}
		}
	},
	{
		displayName: 'GET /organization/billing/subscription',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'billing'
				],
				operation: [
					'api.organization.billing.subscription.get'
				]
			}
		}
	},
	{
		displayName: 'Date From',
		name: 'dateTime:dateFrom',
		required: true,
		description: 'Start of the period, inclusive, in ISO 8601 format',
		default: '',
		type: 'dateTime',
		routing: {
			send: {
				type: 'query',
				property: 'dateFrom',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'billing'
				],
				operation: [
					'api.organization.billing.cdn.usage.get'
				]
			}
		},
		placeholder: '2026-09-01T00:00:00+00:00'
	},
	{
		displayName: 'Date To',
		name: 'dateTime:dateTo',
		required: true,
		description: 'End of the period, inclusive, in ISO 8601 format. Not earlier than `dateFrom` and at most 366 days after it',
		default: '',
		type: 'dateTime',
		routing: {
			send: {
				type: 'query',
				property: 'dateTo',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'billing'
				],
				operation: [
					'api.organization.billing.cdn.usage.get'
				]
			}
		},
		placeholder: '2026-09-30T23:59:59+00:00'
	},
	{
		displayName: 'Date From',
		name: 'dateTime:dateFrom',
		required: true,
		description: 'Start of the period, inclusive, in ISO 8601 format',
		default: '',
		type: 'dateTime',
		routing: {
			send: {
				type: 'query',
				property: 'dateFrom',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'billing'
				],
				operation: [
					'api.organization.billing.credits.usage.get'
				]
			}
		},
		placeholder: '2026-09-01T00:00:00+00:00'
	},
	{
		displayName: 'Date To',
		name: 'dateTime:dateTo',
		required: true,
		description: 'End of the period, inclusive, in ISO 8601 format. Not earlier than `dateFrom` and at most 366 days after it',
		default: '',
		type: 'dateTime',
		routing: {
			send: {
				type: 'query',
				property: 'dateTo',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'billing'
				],
				operation: [
					'api.organization.billing.credits.usage.get'
				]
			}
		},
		placeholder: '2026-09-30T23:59:59+00:00'
	},
	{
		displayName: 'Limit',
		name: 'limit',
		description: 'Max number of results to return',
		default: 50,
		type: 'number',
		routing: {
			send: {
				type: 'query',
				property: 'limit',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'billing'
				],
				operation: [
					'api.organization.billing.payments.getMany'
				],
				returnAll: [
					false
				]
			}
		},
		typeOptions: {
			minValue: 1
		}
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: true,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [
					'billing'
				],
				operation: [
					'api.organization.billing.payments.getMany'
				]
			}
		}
	}
];
