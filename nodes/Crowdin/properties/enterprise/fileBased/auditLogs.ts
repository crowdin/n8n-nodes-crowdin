// Auto-generated - do not edit manually

import type { INodeProperties } from 'n8n-workflow';
import { cursorPagination } from '../../../utils/pagination';

export const auditLogsProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				]
			}
		},
		options: [
			{
				name: 'List Audit Logs',
				value: 'api.audit-logs.getMany',
				action: 'List Audit Logs',
				description: '**Required scopes:** `audit-log` (Read only).\n\nReturns the audit log records of the organization: the changes made through the API and the web interface. Records are sorted by creation date, newest first, and kept for at least 90 days. Supports both [pagination](#section/Introduction/Pagination) modes: to fetch only the records added since your last request, use `pagination=cursor` with `orderBy=id asc`, keep the last `endCursor` and pass it as `after`.\n\n__Note:__ An organization admin reads any records; any other member reads only their own, so `userId` must be their ID. Project and group restrictions of the token do not narrow the result',
				routing: {
					request: {
						method: 'GET',
						url: '=/audit-logs'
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
					},
					operations: {
						pagination: cursorPagination
					}
				}
			},
			{
				name: 'Export Audit Log',
				value: 'api.audit-logs.exports.post',
				action: 'Export Audit Log',
				description: '**Required scopes:** `audit-log` (Read only).\n\nStarts an [asynchronous operation](#section/Introduction/Asynchronous-Operations) that builds a file with the audit log records matching the filters, newest first, and returns its `identifier`. Poll [Check Audit Log Export Status](#operation/api.audit-logs.exports.get) until `status` is `finished`, then call [Download Audit Log Export](#operation/api.audit-logs.exports.download) for a link to the file. Records in the file have the same fields as in [List Audit Logs](#operation/api.audit-logs.getMany), except `user.avatarUrl`; in CSV, `user` and `project` are split into the `userId`, `username`, `userFullName`, `projectId` and `projectName` columns.\n\n__Note:__ An organization admin exports any records; any other member exports only their own, so `userId` must be their ID.',
				routing: {
					request: {
						method: 'POST',
						url: '=/audit-logs/exports'
					}
				}
			},
			{
				name: 'Check Audit Log Export Status',
				value: 'api.audit-logs.exports.get',
				action: 'Check Audit Log Export Status',
				description: '**Required scopes:** `audit-log` (Read only).\n\nReturns the status of an export started by [Export Audit Log](#operation/api.audit-logs.exports.post). The file can be downloaded once `status` is `finished`.',
				routing: {
					request: {
						method: 'GET',
						url: '=/audit-logs/exports/{{$parameter["exportId"]}}'
					}
				}
			},
			{
				name: 'Download Audit Log Export',
				value: 'api.audit-logs.exports.download',
				action: 'Download Audit Log Export',
				description: '**Required scopes:** `audit-log` (Read only).\n\nReturns a link to the exported file, which expires one hour after this call. The export has to be `finished`; until it is, this operation answers 404.',
				routing: {
					request: {
						method: 'GET',
						url: '=/audit-logs/exports/{{$parameter["exportId"]}}/download'
					}
				}
			}
		],
		default: 'api.audit-logs.getMany'
	},
	{
		displayName: 'GET /audit-logs',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				]
			}
		}
	},
	{
		displayName: 'POST /audit-logs/exports',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.post'
				]
			}
		}
	},
	{
		displayName: 'GET /audit-logs/exports/{exportId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.get'
				]
			}
		}
	},
	{
		displayName: 'GET /audit-logs/exports/{exportId}/download',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.download'
				]
			}
		}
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
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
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
		displayName: 'Pagination',
		name: 'pagination',
		description: 'Pagination mode. One of: `offset`, `cursor`. Default is `offset`. Read more about [pagination](#section/Introduction/Pagination)',
		default: '',
		type: 'options',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'offset',
				value: 'offset'
			},
			{
				name: 'cursor',
				value: 'cursor'
			}
		],
		routing: {
			send: {
				type: 'query',
				property: 'pagination',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				],
				returnAll: [
					false
				]
			}
		}
	},
	{
		displayName: 'After',
		name: 'after',
		description: 'Returns the items after this cursor: the `endCursor` of a page or the `cursor` of an item. Selects `cursor` pagination. The cursor keeps `orderBy` but not the filters, so send the filters of the request that returned it\n\n__Note:__ Cannot be used together with `before` or `offset`',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'after',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				],
				returnAll: [
					false
				]
			}
		},
		placeholder: 'eyJvIjoiaWQ6YXNjIiwiayI6WzEyMDM0NV19'
	},
	{
		displayName: 'Before',
		name: 'before',
		description: 'Returns the items before this cursor: the `startCursor` of a page or the `cursor` of an item. Selects `cursor` pagination. The cursor keeps `orderBy` but not the filters, so send the filters of the request that returned it\n\n__Note:__ Cannot be used together with `after` or `offset`',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'before',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				],
				returnAll: [
					false
				]
			}
		},
		placeholder: 'eyJvIjoiaWQ6YXNjIiwiayI6WzEyMDMyMV19'
	},
	{
		displayName: 'Order By',
		name: 'orderBy',
		description: 'All fields take the same direction, either `asc` or `desc`. Read more about [sorting rules](#section/Introduction/Sorting)',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'orderBy',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				]
			}
		},
		placeholder: 'id asc'
	},
	{
		displayName: 'Created After',
		name: 'dateTime:createdAfter',
		description: 'Filter results to records created at or after this date, in ISO 8601 format',
		default: '',
		type: 'dateTime',
		routing: {
			send: {
				type: 'query',
				property: 'createdAfter',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				]
			}
		},
		placeholder: '2026-11-01T00:00:00+00:00'
	},
	{
		displayName: 'Created Before',
		name: 'dateTime:createdBefore',
		description: 'Filter results to records created at or before this date, in ISO 8601 format',
		default: '',
		type: 'dateTime',
		routing: {
			send: {
				type: 'query',
				property: 'createdBefore',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				]
			}
		},
		placeholder: '2026-11-30T23:59:59+00:00'
	},
	{
		displayName: 'User Id',
		name: 'userId',
		description: 'Filter results to actions of this user. Get via [List Users](#operation/api.users.getMany)\n\n__Note:__ Required for a member who is not an organization admin, and it must be their own ID',
		default: '',
		type: 'options',
		routing: {
			send: {
				type: 'query',
				property: 'userId',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Project Id',
		name: 'projectId',
		description: 'Filter results to actions in this project. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		routing: {
			send: {
				type: 'query',
				property: 'projectId',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Action Group',
		name: 'actionGroup',
		description: 'Filter results to an action group, the category the action belongs to. Take the ID from the `actionGroup` field of a record',
		default: 0,
		type: 'number',
		routing: {
			send: {
				type: 'query',
				property: 'actionGroup',
				value: '={{ $value !== 0 ? $value : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				]
			}
		},
		placeholder: '35'
	},
	{
		displayName: 'Action',
		name: 'action',
		description: 'Filter results to this action',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'action',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				]
			}
		},
		placeholder: 'branch.create'
	},
	{
		displayName: 'Source',
		name: 'source',
		description: 'Filter results to actions made through this source. One of: `api`, `web`',
		default: '',
		type: 'options',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'api',
				value: 'api'
			},
			{
				name: 'web',
				value: 'web'
			}
		],
		routing: {
			send: {
				type: 'query',
				property: 'source',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				]
			}
		}
	},
	{
		displayName: 'Format',
		name: 'format',
		type: 'options',
		default: '',
		description: 'Format of the exported file. One of: `csv`, `json`. Default is `csv`',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'csv',
				value: 'csv'
			},
			{
				name: 'json',
				value: 'json'
			}
		],
		routing: {
			send: {
				property: 'format',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.post'
				]
			}
		}
	},
	{
		displayName: 'Created After',
		name: 'dateTime:createdAfter',
		type: 'dateTime',
		default: '',
		description: 'Filter results to records created at or after this date, in ISO 8601 format',
		routing: {
			send: {
				property: 'createdAfter',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.post'
				]
			}
		},
		placeholder: '2026-11-01T00:00:00+00:00'
	},
	{
		displayName: 'Created Before',
		name: 'dateTime:createdBefore',
		type: 'dateTime',
		default: '',
		description: 'Filter results to records created at or before this date, in ISO 8601 format',
		routing: {
			send: {
				property: 'createdBefore',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.post'
				]
			}
		},
		placeholder: '2026-11-30T23:59:59+00:00'
	},
	{
		displayName: 'User Id',
		name: 'userId',
		type: 'options',
		default: '',
		description: 'Filter results to actions of this user. Get via [List Users](#operation/api.users.getMany)\n\n__Note:__ Required for a member who is not an organization admin, and it must be their own ID',
		routing: {
			send: {
				property: 'userId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Project Id',
		name: 'projectId',
		type: 'options',
		default: '',
		description: 'Filter results to actions in this project. Get via [List Projects](#operation/api.projects.getMany)',
		routing: {
			send: {
				property: 'projectId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Action Group',
		name: 'actionGroup',
		type: 'number',
		default: 0,
		description: 'Filter results to an action group, the category the action belongs to. Take the ID from the `actionGroup` field of a record',
		routing: {
			send: {
				property: 'actionGroup',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value !== 0 ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.post'
				]
			}
		},
		placeholder: '35'
	},
	{
		displayName: 'Action',
		name: 'action',
		type: 'string',
		default: '',
		description: 'Filter results to this action',
		routing: {
			send: {
				property: 'action',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.post'
				]
			}
		},
		placeholder: 'branch.create'
	},
	{
		displayName: 'Source',
		name: 'source',
		type: 'options',
		default: '',
		description: 'Filter results to actions made through this source. One of: `api`, `web`',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'api',
				value: 'api'
			},
			{
				name: 'web',
				value: 'web'
			}
		],
		routing: {
			send: {
				property: 'source',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.post'
				]
			}
		}
	},
	{
		displayName: 'Export Id',
		name: 'exportId',
		required: true,
		description: 'ID of the export. Get via [Export Audit Log](#operation/api.audit-logs.exports.post)',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.get'
				]
			}
		}
	},
	{
		displayName: 'Export Id',
		name: 'exportId',
		required: true,
		description: 'ID of the export. Get via [Export Audit Log](#operation/api.audit-logs.exports.post)',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'auditLogs'
				],
				operation: [
					'api.audit-logs.exports.download'
				]
			}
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
					'auditLogs'
				],
				operation: [
					'api.audit-logs.getMany'
				]
			}
		}
	}
];
