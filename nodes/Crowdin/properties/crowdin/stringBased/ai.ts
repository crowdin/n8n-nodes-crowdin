// Auto-generated - do not edit manually

import type { INodeProperties } from 'n8n-workflow';
import { transformToJsonPatch, normalizeRootBody, normalizeFieldBody } from '../../../utils/preSend';

export const aiProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: [
					'ai'
				]
			}
		},
		options: [
			{
				name: 'List AI Snippets',
				value: 'api.ai.prompts.snippets.getMany',
				action: 'List AI Snippets',
				description: '**Required scopes:** `ai.prompt` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/settings/snippets'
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
				name: 'Add AI Snippet',
				value: 'api.ai.prompts.snippets.post',
				action: 'Add AI Snippet',
				description: '**Required scopes:** `ai.prompt` (Read and Write).',
				routing: {
					request: {
						method: 'POST',
						url: '=/users/{{$parameter["userId"]}}/ai/settings/snippets'
					}
				}
			},
			{
				name: 'Get AI Snippet',
				value: 'api.ai.prompts.snippets.get',
				action: 'Get AI Snippet',
				description: '**Required scopes:** `ai.prompt` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/settings/snippets/{{$parameter["aiSnippetId"]}}'
					}
				}
			},
			{
				name: 'Delete AI Snippet',
				value: 'api.ai.prompts.snippets.delete',
				action: 'Delete AI Snippet',
				description: '**Required scopes:** `ai.prompt` (Read and Write).',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/users/{{$parameter["userId"]}}/ai/settings/snippets/{{$parameter["aiSnippetId"]}}'
					},
					output: {
						postReceive: [
							{
								type: 'set',
								properties: {
									value: '={{ { "success": true } }}'
								}
							}
						]
					}
				}
			},
			{
				name: 'Edit AI Snippet',
				value: 'api.ai.prompts.snippets.patch',
				action: 'Edit AI Snippet',
				description: '**Required scopes:** `ai.prompt` (Read and Write).',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/users/{{$parameter["userId"]}}/ai/settings/snippets/{{$parameter["aiSnippetId"]}}'
					},
					send: {
						preSend: [
							transformToJsonPatch
						]
					}
				}
			},
			{
				name: 'AI File Translations',
				value: 'api.users.ai.file-translations.post',
				action: 'AI File Translations',
				description: '**Required scopes:** `ai.translate` (Read and Write).',
				routing: {
					request: {
						method: 'POST',
						url: '=/users/{{$parameter["userId"]}}/ai/file-translations'
					}
				}
			},
			{
				name: 'Get File Translations Status',
				value: 'api.users.ai.file-translations.get',
				action: 'Get File Translations Status',
				description: '**Required scopes:** `ai.translate` (Read and Write).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/file-translations/{{$parameter["jobIdentifier"]}}'
					}
				}
			},
			{
				name: 'Cancel File Translations',
				value: 'api.users.ai.file-translations.delete',
				action: 'Cancel File Translations',
				description: '**Required scopes:** `ai.translate` (Read and Write).',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/users/{{$parameter["userId"]}}/ai/file-translations/{{$parameter["jobIdentifier"]}}'
					},
					output: {
						postReceive: [
							{
								type: 'set',
								properties: {
									value: '={{ { "success": true } }}'
								}
							}
						]
					}
				}
			},
			{
				name: 'Download Translated File',
				value: 'api.users.ai.file-translations.download',
				action: 'Download Translated File',
				description: '**Required scopes:** `ai.translate` (Read and Write).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/file-translations/{{$parameter["jobIdentifier"]}}/download'
					}
				}
			},
			{
				name: 'Download Translated File Strings',
				value: 'api.users.ai.file-translations.download-strings',
				action: 'Download Translated File Strings',
				description: '**Required scopes:** `ai.translate` (Read and Write).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/file-translations/{{$parameter["jobIdentifier"]}}/translations'
					}
				}
			},
			{
				name: 'Clone AI Prompt',
				value: 'api.users.ai.prompts.clones.post',
				action: 'Clone AI Prompt',
				description: '**Required scopes:** `ai.prompt` (Read and Write).',
				routing: {
					request: {
						method: 'POST',
						url: '=/users/{{$parameter["userId"]}}/ai/prompts/{{$parameter["aiPromptId"]}}/clones'
					}
				}
			},
			{
				name: 'List AI Prompts',
				value: 'api.ai.prompts.getMany',
				action: 'List AI Prompts',
				description: '**Required scopes:** `ai.prompt` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/prompts'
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
				name: 'Add AI Prompt',
				value: 'api.users.ai.prompts.post',
				action: 'Add AI Prompt',
				description: '**Required scopes:** `ai.prompt` (Read and Write).',
				routing: {
					request: {
						method: 'POST',
						url: '=/users/{{$parameter["userId"]}}/ai/prompts'
					}
				}
			},
			{
				name: 'Get AI Prompt',
				value: 'api.users.ai.prompts.get',
				action: 'Get AI Prompt',
				description: '**Required scopes:** `ai.prompt` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/prompts/{{$parameter["aiPromptId"]}}'
					}
				}
			},
			{
				name: 'Delete AI Prompt',
				value: 'api.users.ai.prompts.delete',
				action: 'Delete AI Prompt',
				description: '**Required scopes:** `ai.prompt` (Read and Write).',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/users/{{$parameter["userId"]}}/ai/prompts/{{$parameter["aiPromptId"]}}'
					},
					output: {
						postReceive: [
							{
								type: 'set',
								properties: {
									value: '={{ { "success": true } }}'
								}
							}
						]
					}
				}
			},
			{
				name: 'Edit AI Prompt',
				value: 'api.users.ai.prompts.patch',
				action: 'Edit AI Prompt',
				description: '**Required scopes:** `ai.prompt` (Read and Write).',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/users/{{$parameter["userId"]}}/ai/prompts/{{$parameter["aiPromptId"]}}'
					},
					send: {
						preSend: [
							transformToJsonPatch
						]
					}
				}
			},
			{
				name: 'List AI Provider Models',
				value: 'api.ai.providers.models.crowdin.getMany',
				action: 'List AI Provider Models',
				description: '**Required scopes:** `ai.provider` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/providers/models'
					},
					output: {
						postReceive: [
							{
								type: 'rootProperty',
								properties: {
									property: 'data'
								}
							}
						]
					}
				}
			},
			{
				name: 'List AI Providers',
				value: 'api.ai.providers.getMany',
				action: 'List AI Providers',
				description: '**Required scopes:** `ai.provider` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/providers'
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
				name: 'Add AI Provider',
				value: 'api.users.ai.providers.post',
				action: 'Add AI Provider',
				description: '**Required scopes:** `ai.provider` (Read and Write).',
				routing: {
					request: {
						method: 'POST',
						url: '=/users/{{$parameter["userId"]}}/ai/providers'
					}
				}
			},
			{
				name: 'Get AI Provider',
				value: 'api.users.ai.providers.get',
				action: 'Get AI Provider',
				description: '**Required scopes:** `ai.provider` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/providers/{{$parameter["aiProviderId"]}}'
					}
				}
			},
			{
				name: 'Delete AI Provider',
				value: 'api.users.ai.providers.delete',
				action: 'Delete AI Provider',
				description: '**Required scopes:** `ai.provider` (Read and Write).',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/users/{{$parameter["userId"]}}/ai/providers/{{$parameter["aiProviderId"]}}'
					},
					output: {
						postReceive: [
							{
								type: 'set',
								properties: {
									value: '={{ { "success": true } }}'
								}
							}
						]
					}
				}
			},
			{
				name: 'Edit AI Provider',
				value: 'api.users.ai.providers.patch',
				action: 'Edit AI Provider',
				description: '**Required scopes:** `ai.provider` (Read and Write).',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/users/{{$parameter["userId"]}}/ai/providers/{{$parameter["aiProviderId"]}}'
					},
					send: {
						preSend: [
							transformToJsonPatch
						]
					}
				}
			},
			{
				name: 'List AI Provider Models',
				value: 'api.ai.providers.models.getMany',
				action: 'List AI Provider Models',
				description: '**Required scopes:** `ai.provider` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/providers/{{$parameter["aiProviderId"]}}/models'
					},
					output: {
						postReceive: [
							{
								type: 'rootProperty',
								properties: {
									property: 'data'
								}
							}
						]
					}
				}
			},
			{
				name: 'List Supported AI Provider Models',
				value: 'api.ai.providers.supported-models.crowdin.getMany',
				action: 'List Supported AI Provider Models',
				description: '**Required scopes:** `ai.provider` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/providers/supported-models'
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
				name: 'Generate AI Report',
				value: 'api.users.ai.reports.post',
				action: 'Generate AI Report',
				description: '**Required scopes:** `ai.provider` (Read only).\n\nGeneration is asynchronous and takes three requests. This one starts it and returns the report `identifier`. Then poll [Check AI Report Generation Status](#operation/api.users.ai.reports.get) until its `status` is `finished`; `progress` counts up to 100 meanwhile. Finally [Download AI Report](#operation/api.users.ai.reports.download.download) returns a short-lived `URL`. Fetch that URL to get the report file itself.',
				routing: {
					request: {
						method: 'POST',
						url: '=/users/{{$parameter["userId"]}}/ai/reports'
					}
				}
			},
			{
				name: 'Check AI Report Generation Status',
				value: 'api.users.ai.reports.get',
				action: 'Check AI Report Generation Status',
				description: '**Required scopes:** `ai.provider` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/reports/{{$parameter["aiReportId"]}}'
					}
				}
			},
			{
				name: 'Download AI Report',
				value: 'api.users.ai.reports.download.download',
				action: 'Download AI Report',
				description: '**Required scopes:** `ai.provider` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/reports/{{$parameter["aiReportId"]}}/download'
					}
				}
			},
			{
				name: 'List AI Request Logs',
				value: 'api.ai.requestLogs.getMany',
				action: 'List AI Request Logs',
				description: '**Required scopes:** `ai.request-log` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/request-logs'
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
				name: 'Export AI Request Logs',
				value: 'api.ai.requestLogs.exports.post',
				action: 'Export AI Request Logs',
				description: '**Required scopes:** `ai.request-log` (Read only).\n\nStarts an [asynchronous operation](#section/Introduction/Asynchronous-Operations) that builds a file with the AI request logs matching the filters, and returns its `identifier`. Poll [Check AI Request Logs Export Status](#operation/api.ai.requestLogs.exports.get) until `status` is `finished`, then call [Download AI Request Logs Export](#operation/api.ai.requestLogs.exports.download) for a link to the file.\n\nPassing no filters exports every log entry of the organization, newest first. Columns and value formatting are identical to [List AI Request Logs](#operation/api.ai.requestLogs.getMany).',
				routing: {
					request: {
						method: 'POST',
						url: '=/users/{{$parameter["userId"]}}/ai/request-logs/exports'
					}
				}
			},
			{
				name: 'Check AI Request Logs Export Status',
				value: 'api.ai.requestLogs.exports.get',
				action: 'Check AI Request Logs Export Status',
				description: '**Required scopes:** `ai.request-log` (Read only).\n\nReturns the status of an export started by [Export AI Request Logs](#operation/api.ai.requestLogs.exports.post). The file can be downloaded once `status` is `finished`.',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/request-logs/exports/{{$parameter["exportId"]}}'
					}
				}
			},
			{
				name: 'Download AI Request Logs Export',
				value: 'api.ai.requestLogs.exports.download',
				action: 'Download AI Request Logs Export',
				description: '**Required scopes:** `ai.request-log` (Read only).\n\nReturns a link to the exported file, which expires one hour after this call. The export has to be `finished`; until it is, this operation answers 404.',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/request-logs/exports/{{$parameter["exportId"]}}/download'
					}
				}
			},
			{
				name: 'Get AI Settings',
				value: 'api.users.ai.settings.get',
				action: 'Get AI Settings',
				description: '**Required scopes:** `ai` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/settings'
					}
				}
			},
			{
				name: 'AI Translate Strings',
				value: 'api.users.ai.translate.strings.post',
				action: 'AI Translate Strings',
				description: '**Required scopes:** `ai.translate` (Read and Write).',
				routing: {
					request: {
						method: 'POST',
						url: '=/users/{{$parameter["userId"]}}/ai/translate'
					}
				}
			},
			{
				name: 'List AI Usage Members',
				value: 'api.ai.usage.members.getMany',
				action: 'List AI Usage Members',
				description: '**Required scopes:** `ai` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/usage/members'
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
				name: 'Get AI Usage Member',
				value: 'api.ai.usage.members.get',
				action: 'Get AI Usage Member',
				description: '**Required scopes:** `ai` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/users/{{$parameter["userId"]}}/ai/usage/members/{{$parameter["memberId"]}}'
					}
				}
			},
			{
				name: 'Get Project AI Settings',
				value: 'api.projects.ai.settings.get',
				action: 'Get Project AI Settings',
				description: '**Required scopes:** `project` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/ai/settings'
					}
				}
			}
		],
		default: 'api.ai.prompts.snippets.getMany'
	},
	{
		displayName: 'GET /users/{userId}/ai/settings/snippets',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.getMany'
				]
			}
		}
	},
	{
		displayName: 'POST /users/{userId}/ai/settings/snippets',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.post'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/settings/snippets/{aiSnippetId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.get'
				]
			}
		}
	},
	{
		displayName: 'DELETE /users/{userId}/ai/settings/snippets/{aiSnippetId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.delete'
				]
			}
		}
	},
	{
		displayName: 'PATCH /users/{userId}/ai/settings/snippets/{aiSnippetId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.patch'
				]
			}
		}
	},
	{
		displayName: 'POST /users/{userId}/ai/file-translations',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/file-translations/{jobIdentifier}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.get'
				]
			}
		}
	},
	{
		displayName: 'DELETE /users/{userId}/ai/file-translations/{jobIdentifier}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.delete'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/file-translations/{jobIdentifier}/download',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.download'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/file-translations/{jobIdentifier}/translations',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.download-strings'
				]
			}
		}
	},
	{
		displayName: 'POST /users/{userId}/ai/prompts/{aiPromptId}/clones',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.clones.post'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/prompts',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.getMany'
				]
			}
		}
	},
	{
		displayName: 'POST /users/{userId}/ai/prompts',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.post'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/prompts/{aiPromptId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.get'
				]
			}
		}
	},
	{
		displayName: 'DELETE /users/{userId}/ai/prompts/{aiPromptId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.delete'
				]
			}
		}
	},
	{
		displayName: 'PATCH /users/{userId}/ai/prompts/{aiPromptId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.patch'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/providers/models',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.providers.models.crowdin.getMany'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/providers',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.providers.getMany'
				]
			}
		}
	},
	{
		displayName: 'POST /users/{userId}/ai/providers',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.post'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/providers/{aiProviderId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.get'
				]
			}
		}
	},
	{
		displayName: 'DELETE /users/{userId}/ai/providers/{aiProviderId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.delete'
				]
			}
		}
	},
	{
		displayName: 'PATCH /users/{userId}/ai/providers/{aiProviderId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.patch'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/providers/{aiProviderId}/models',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.providers.models.getMany'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/providers/supported-models',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.providers.supported-models.crowdin.getMany'
				]
			}
		}
	},
	{
		displayName: 'POST /users/{userId}/ai/reports',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.reports.post'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/reports/{aiReportId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.reports.get'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/reports/{aiReportId}/download',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.reports.download.download'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/request-logs',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		}
	},
	{
		displayName: 'POST /users/{userId}/ai/request-logs/exports',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/request-logs/exports/{exportId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.get'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/request-logs/exports/{exportId}/download',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.download'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/settings',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.settings.get'
				]
			}
		}
	},
	{
		displayName: 'POST /users/{userId}/ai/translate',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.translate.strings.post'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/usage/members',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.usage.members.getMany'
				]
			}
		}
	},
	{
		displayName: 'GET /users/{userId}/ai/usage/members/{memberId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.usage.members.get'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/ai/settings',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.projects.ai.settings.get'
				]
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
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
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.getMany'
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
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Description',
		required: true,
		name: 'description',
		type: 'string',
		default: '',
		description: 'The description must be unique and must be between 3 and 255 characters.',
		routing: {
			send: {
				property: 'description',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.post'
				]
			}
		},
		placeholder: 'Product description'
	},
	{
		displayName: 'Placeholder',
		required: true,
		name: 'placeholder',
		type: 'string',
		default: '',
		description: 'The placeholder must be unique and must start with `%custom:` and end with `%`. Allowed characters: `a-z`, `A-Z`, `0-9`, `-`. The full length must not exceed 255 characters.',
		routing: {
			send: {
				property: 'placeholder',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.post'
				]
			}
		},
		placeholder: '%custom:productDescription%'
	},
	{
		displayName: 'Value',
		required: true,
		name: 'value',
		type: 'string',
		default: '',
		description: 'The text that will be utilized in the prompt. The value must not exceed 4000 characters.',
		routing: {
			send: {
				property: 'value',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.post'
				]
			}
		},
		placeholder: 'The product is the professional consulting service that transform challenges into opportunities.'
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Snippet Id',
		name: 'aiSnippetId',
		required: true,
		description: 'AI Snippet identifier. Get via [List AI Snippets](#operation/api.ai.prompts.snippets.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiSnippets'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.delete'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Snippet Id',
		name: 'aiSnippetId',
		required: true,
		description: 'AI Snippet identifier. Get via [List AI Snippets](#operation/api.ai.prompts.snippets.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.delete'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiSnippets'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.patch'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Snippet Id',
		name: 'aiSnippetId',
		required: true,
		description: 'AI Snippet identifier. Get via [List AI Snippets](#operation/api.ai.prompts.snippets.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.patch'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiSnippets'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Storage Id',
		required: true,
		name: 'storageId',
		type: 'options',
		default: '',
		description: 'Storage Identifier of the file to translate. Get via [List Storages](#operation/api.storages.getMany)',
		routing: {
			send: {
				property: 'storageId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getStorages'
		}
	},
	{
		displayName: 'Source Language Id',
		name: 'sourceLanguageId',
		type: 'options',
		default: '',
		description: 'Source Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany). If not specified, auto-detection will be used.',
		routing: {
			send: {
				property: 'sourceLanguageId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getLanguages'
		}
	},
	{
		displayName: 'Target Language Id',
		required: true,
		name: 'targetLanguageId',
		type: 'options',
		default: '',
		description: 'Target Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany)',
		routing: {
			send: {
				property: 'targetLanguageId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getLanguages'
		}
	},
	{
		displayName: 'Type',
		name: 'type',
		type: 'options',
		default: '',
		description: 'Values available:\n- empty value or \'auto\' — Try to detect file type by extension or MIME type\n- \'android\' — Android (*.xml)\n- \'macosx\' — Mac OS X / iOS (*.strings)\n- \'resx\' — .NET, Windows Phone (*.resx)\n- \'properties\' — Java (*.properties)\n- \'gettext\' — GNU GetText (*.po, *.pot)\n- \'yaml\' — Ruby On Rails (*.yaml, *.yml)\n- \'php\' — Hypertext Preprocessor (*.php)\n- \'json\' — Generic JSON (*.json)\n- \'xml\' — Generic XML (*.xml)\n- \'ini\' — Generic INI (*.ini)\n- \'rc\' — Windows Resources (*.rc)\n- \'resw\' — Windows 8 Metro (*.resw)\n- \'resjson\' — Windows 8 Metro (*.resjson)\n- \'qtts\' — Nokia Qt (*.ts)\n- \'joomla\' — Joomla localizable resources (*.ini)\n- \'chrome\' — Google Chrome Extension (*.json)\n- \'dtd\' — Mozilla DTD (*.dtd)\n- \'dklang\' — Delphi DKLang (*.dklang)\n- \'flex\' — Flex (*.properties)\n- \'nsh\' — NSIS Installer Resources (*.nsh)\n- \'wxl\' — WiX Installer (*.wxl)\n- \'xliff\' — XLIFF (*.xliff, *.xlf)\n- \'xliff_two\' — XLIFF 2.0 (*.xliff, *.xlf)\n- \'html\' — HTML (*.html, *.htm, *.xhtml, *.xhtm, *.xht, *.hbs, *.liquid)\n- \'haml\' — Haml (*.haml)\n- \'txt\' — Plain Text (*.txt)\n- \'csv\' — Comma Separated Values (*.csv)\n- \'md\' — Markdown (*.md, *.text, *.markdown...)\n- \'flsnp\' — MadCap Flare (*.flnsp, .flpgpl .fltoc)\n- \'fm_html\' — Jekyll HTML (*.html)\n- \'fm_md\' — Jekyll Markdown (*.md)\n- \'mediawiki\' — MediaWiki (*.wiki, *.wikitext, *.mediawiki)\n- \'docx\' — Microsoft Office, OpenOffice.org Documents, Adobe InDesign, Adobe FrameMaker(*.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm, *.odt, *.ods, *.odg, *.odp, *.imdl, *.mif)\n- \'vsdx\' — Microsoft Visio (*.vsdx, *.vsdm)\n- \'xlsx\' — Microsoft Excel (*.xlsx)\n- \'sbv\' — Youtube .sbv (*.sbv)\n- \'properties_play\' — Play Framework\n- \'properties_xml\' — Java Application (*.xml)\n- \'maxthon\' — Maxthon Browser (*.ini)\n- \'go_json\' — Go (*.gotext.json)\n- \'dita\' — DITA Document (*.dita, *.ditamap)\n- \'mif\' — Adobe FrameMaker (*.mif)\n- \'idml\' — Adobe InDesign (*.idml)\n- \'stringsdict\' — iOS (*.stringsdict)\n- \'plist\' — Mac OS property list (*.plist)\n- \'vtt\' — Video Subtitling and WebVTT (*.vtt)\n- \'vdf\' — Steamworks Localization Valve Data File (*.vdf)\n- \'srt\' — SubRip .srt (*.srt)\n- \'stf\' — Salesforce (*.stf)\n- \'toml\' — Toml (*.toml)\n- \'contentful_rt\' — Contentful (*.json)\n- \'svg\' — SVG (*.svg)\n- \'js\' — JavaScript (*.js)\n- \'coffee\' — CoffeeScript (*.coffee)\n- \'nestjs_i18n\' - NestJS i18n\n- \'loc\' — LOC (*.loc)\n\n__Note__: Use `docx` type to import each cell as a separate source string for XLSX file',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'auto',
				value: 'auto'
			},
			{
				name: 'android',
				value: 'android'
			},
			{
				name: 'macosx',
				value: 'macosx'
			},
			{
				name: 'resx',
				value: 'resx'
			},
			{
				name: 'properties',
				value: 'properties'
			},
			{
				name: 'gettext',
				value: 'gettext'
			},
			{
				name: 'yaml',
				value: 'yaml'
			},
			{
				name: 'php',
				value: 'php'
			},
			{
				name: 'json',
				value: 'json'
			},
			{
				name: 'xml',
				value: 'xml'
			},
			{
				name: 'ini',
				value: 'ini'
			},
			{
				name: 'rc',
				value: 'rc'
			},
			{
				name: 'resw',
				value: 'resw'
			},
			{
				name: 'resjson',
				value: 'resjson'
			},
			{
				name: 'qtts',
				value: 'qtts'
			},
			{
				name: 'joomla',
				value: 'joomla'
			},
			{
				name: 'chrome',
				value: 'chrome'
			},
			{
				name: 'dtd',
				value: 'dtd'
			},
			{
				name: 'dklang',
				value: 'dklang'
			},
			{
				name: 'flex',
				value: 'flex'
			},
			{
				name: 'nsh',
				value: 'nsh'
			},
			{
				name: 'wxl',
				value: 'wxl'
			},
			{
				name: 'xliff',
				value: 'xliff'
			},
			{
				name: 'xliff_two',
				value: 'xliff_two'
			},
			{
				name: 'html',
				value: 'html'
			},
			{
				name: 'haml',
				value: 'haml'
			},
			{
				name: 'txt',
				value: 'txt'
			},
			{
				name: 'csv',
				value: 'csv'
			},
			{
				name: 'md',
				value: 'md'
			},
			{
				name: 'mdx_v1',
				value: 'mdx_v1'
			},
			{
				name: 'mdx_v2',
				value: 'mdx_v2'
			},
			{
				name: 'flsnp',
				value: 'flsnp'
			},
			{
				name: 'fm_html',
				value: 'fm_html'
			},
			{
				name: 'fm_md',
				value: 'fm_md'
			},
			{
				name: 'mediawiki',
				value: 'mediawiki'
			},
			{
				name: 'docx',
				value: 'docx'
			},
			{
				name: 'vsdx',
				value: 'vsdx'
			},
			{
				name: 'xlsx',
				value: 'xlsx'
			},
			{
				name: 'sbv',
				value: 'sbv'
			},
			{
				name: 'properties_play',
				value: 'properties_play'
			},
			{
				name: 'properties_xml',
				value: 'properties_xml'
			},
			{
				name: 'maxthon',
				value: 'maxthon'
			},
			{
				name: 'go_json',
				value: 'go_json'
			},
			{
				name: 'dita',
				value: 'dita'
			},
			{
				name: 'idml',
				value: 'idml'
			},
			{
				name: 'mif',
				value: 'mif'
			},
			{
				name: 'stringsdict',
				value: 'stringsdict'
			},
			{
				name: 'plist',
				value: 'plist'
			},
			{
				name: 'vtt',
				value: 'vtt'
			},
			{
				name: 'vdf',
				value: 'vdf'
			},
			{
				name: 'srt',
				value: 'srt'
			},
			{
				name: 'stf',
				value: 'stf'
			},
			{
				name: 'toml',
				value: 'toml'
			},
			{
				name: 'contentful_rt',
				value: 'contentful_rt'
			},
			{
				name: 'svg',
				value: 'svg'
			},
			{
				name: 'js',
				value: 'js'
			},
			{
				name: 'coffee',
				value: 'coffee'
			},
			{
				name: 'ts',
				value: 'ts'
			},
			{
				name: 'i18next_json',
				value: 'i18next_json'
			},
			{
				name: 'xaml',
				value: 'xaml'
			},
			{
				name: 'arb',
				value: 'arb'
			},
			{
				name: 'adoc',
				value: 'adoc'
			},
			{
				name: 'fbt',
				value: 'fbt'
			},
			{
				name: 'webxml',
				value: 'webxml'
			},
			{
				name: 'nestjs_i18n',
				value: 'nestjs_i18n'
			},
			{
				name: 'loc',
				value: 'loc'
			}
		],
		routing: {
			send: {
				property: 'type',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		}
	},
	{
		displayName: 'Parser Version',
		name: 'parserVersion',
		type: 'number',
		default: 0,
		description: 'Using latest parser version by default.\n\n__Note:__ Must be used together with `type`',
		routing: {
			send: {
				property: 'parserVersion',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value !== 0 ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		placeholder: '1'
	},
	{
		displayName: 'Tm Ids',
		name: 'tmIds',
		type: 'multiOptions',
		default: [],
		description: 'Array of Translation Memory IDs. Get via [List TMs](#operation/api.tms.getMany)',
		routing: {
			send: {
				property: 'tmIds',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getTranslationMemoriesMulti'
		}
	},
	{
		displayName: 'Glossary Ids',
		name: 'glossaryIds',
		type: 'multiOptions',
		default: [],
		description: 'Array of Glossary Identifiers. Get via [List Glossaries](#operation/api.glossaries.getMany)',
		routing: {
			send: {
				property: 'glossaryIds',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getGlossariesMulti'
		}
	},
	{
		displayName: 'Style Guide Ids',
		name: 'styleGuideIds',
		type: 'multiOptions',
		default: [],
		description: 'Array of Style Guide Identifiers. Get via [List Style Guides](#operation/api.style-guides.getMany)',
		routing: {
			send: {
				property: 'styleGuideIds',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getStyleGuidesMulti'
		}
	},
	{
		displayName: 'Ai Prompt Id',
		name: 'aiPromptId',
		type: 'options',
		default: '',
		description: 'Pre-Translation Prompt Identifier. Get via [List Prompts](#operation/api.ai.prompts.getMany)\n\n__Note:__ Can\'t be used with `aiProviderId` or `aiModelId` in same request',
		routing: {
			send: {
				property: 'aiPromptId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiPrompts'
		}
	},
	{
		displayName: 'Ai Provider Id',
		name: 'aiProviderId',
		type: 'options',
		default: '',
		description: 'AI Provider Identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany)\n\n__Note:__ Must be used together with `aiModelId`. Can\'t be used with `aiPromptId` in same request',
		routing: {
			send: {
				property: 'aiProviderId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiProviders'
		}
	},
	{
		displayName: 'Ai Model Id',
		name: 'aiModelId',
		type: 'options',
		default: '',
		description: 'AI Model ID. Get via [List AI Provider Models](#operation/api.ai.providers.models.getMany)\n\n__Note:__ Must be used together with `aiProviderId`. Can\'t be used with `aiPromptId` in same request',
		routing: {
			send: {
				property: 'aiModelId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiProviderModels',
			loadOptionsDependsOn: [
				'aiProviderId'
			]
		}
	},
	{
		displayName: 'Instructions',
		name: 'instructions',
		type: 'fixedCollection',
		default: {},
		description: 'Custom instructions for translation',
		routing: {
			send: {
				property: 'instructions',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value.items?.map(i => i._value) || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		typeOptions: {
			multipleValues: true
		},
		placeholder: 'Add Item',
		options: [
			{
				displayName: 'Items',
				name: 'items',
				values: [
					{
						displayName: 'Value',
						name: '_value',
						type: 'string',
						default: ''
					}
				]
			}
		]
	},
	{
		displayName: 'Attachment Ids',
		name: 'attachmentIds',
		type: 'fixedCollection',
		default: {},
		description: 'Storage IDs of images to pass to AI as attachments (max 10). Get via [List Storages](#operation/api.storages.getMany)\n\nOnly image files are allowed:\n * jpeg\n * jpg\n * png\n * gif\n * webp',
		routing: {
			send: {
				property: 'attachmentIds',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value.items?.map(i => i._value) || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.post'
				]
			}
		},
		typeOptions: {
			multipleValues: true
		},
		placeholder: 'Add Item',
		options: [
			{
				displayName: 'Items',
				name: 'items',
				values: [
					{
						displayName: 'Value',
						name: '_value',
						type: 'number',
						default: 0,
						placeholder: '0'
					}
				]
			}
		]
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Job Identifier',
		name: 'jobIdentifier',
		required: true,
		description: 'AI File Translations job identifier',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.get'
				]
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.delete'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Job Identifier',
		name: 'jobIdentifier',
		required: true,
		description: 'AI File Translations job identifier',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.delete'
				]
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.download'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Job Identifier',
		name: 'jobIdentifier',
		required: true,
		description: 'AI File Translations job identifier',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.download'
				]
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.download-strings'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Job Identifier',
		name: 'jobIdentifier',
		required: true,
		description: 'AI File Translations job identifier',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.file-translations.download-strings'
				]
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.clones.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Prompt Id',
		name: 'aiPromptId',
		required: true,
		description: 'AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.clones.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiPrompts'
		}
	},
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		default: '',
		description: 'AI prompt name',
		routing: {
			send: {
				property: 'name',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.clones.post'
				]
			}
		},
		placeholder: 'Pre-translate prompt'
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.getMany'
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
		description: 'Allows you to filter the prompts available for the specific project. Get via [List Projects](#operation/api.projects.getMany)',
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
					'ai'
				],
				operation: [
					'api.ai.prompts.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Action',
		name: 'action',
		description: 'Allows you to filter the prompts available for the specific action',
		default: '',
		type: 'options',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'pre_translate',
				value: 'pre_translate'
			},
			{
				name: 'qa_check',
				value: 'qa_check'
			}
		],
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
					'ai'
				],
				operation: [
					'api.ai.prompts.getMany'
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
					'ai'
				],
				operation: [
					'api.ai.prompts.getMany'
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
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Name',
		required: true,
		name: 'name',
		type: 'string',
		default: '',
		description: 'AI prompt name',
		routing: {
			send: {
				property: 'name',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.post'
				]
			}
		},
		placeholder: 'Pre-translate prompt'
	},
	{
		displayName: 'Action',
		required: true,
		name: 'action',
		type: 'options',
		default: 'pre_translate',
		description: undefined,
		options: [
			{
				name: 'pre_translate',
				value: 'pre_translate'
			},
			{
				name: 'qa_check',
				value: 'qa_check'
			},
			{
				name: 'advisor_context_review',
				value: 'advisor_context_review'
			}
		],
		routing: {
			send: {
				property: 'action',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.post'
				]
			}
		}
	},
	{
		displayName: 'Ai Provider Id',
		name: 'aiProviderId',
		type: 'options',
		default: '',
		description: 'AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany)',
		routing: {
			send: {
				property: 'aiProviderId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiProviders'
		}
	},
	{
		displayName: 'Ai Model Id',
		name: 'aiModelId',
		type: 'options',
		default: '',
		description: 'Ai Model id. Get via [List AI Provider Models](#operation/api.ai.providers.models.getMany)',
		routing: {
			send: {
				property: 'aiModelId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiProviderModels',
			loadOptionsDependsOn: [
				'aiProviderId'
			]
		}
	},
	{
		displayName: 'Enabled Project Ids',
		name: 'enabledProjectIds',
		type: 'multiOptions',
		default: [],
		description: 'Array of project ids. Get via [List Projects](#operation/api.projects.getMany)',
		routing: {
			send: {
				property: 'enabledProjectIds',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjectsMulti'
		}
	},
	{
		displayName: 'Config',
		name: 'config',
		required: true,
		description: 'AI prompt configuration',
		default: {},
		type: 'fixedCollection',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.post'
				]
			}
		},
		options: [
			{
				displayName: 'Basic mode (pre-translate action)',
				name: '_basicModePreTranslateAction',
				values: [
					{
						displayName: 'Mode',
						name: 'mode',
						type: 'options',
						default: 'basic',
						description: undefined,
						required: true,
						options: [
							{
								name: 'basic',
								value: 'basic'
							}
						]
					},
					{
						displayName: 'Snippets',
						name: 'snippets',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getAiSnippetsByPlaceholderMulti'
						},
						default: [],
						description: 'Array of snippets. Get via [List AI Snippets](#operation/api.ai.snippets.getMany)'
					},
					{
						displayName: 'Other Language Translations',
						name: 'otherLanguageTranslations',
						type: 'fixedCollection',
						default: {},
						description: undefined,
						placeholder: 'Add Field',
						options: [
							{
								displayName: 'Fields',
								name: 'fields',
								values: [
									{
										displayName: 'Is Enabled',
										name: 'isEnabled',
										type: 'boolean',
										default: true,
										description: undefined
									},
									{
										displayName: 'Language Ids',
										name: 'languageIds',
										type: 'multiOptions',
										typeOptions: {
											loadOptionsMethod: 'getLanguagesMulti'
										},
										default: [],
										description: 'Array of language ids. Get via [List Supported Languages](#operation/api.languages.getMany)'
									}
								]
							}
						]
					},
					{
						displayName: 'Glossary Terms',
						name: 'glossaryTerms',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Tm Suggestions',
						name: 'tmSuggestions',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'File Context',
						name: 'fileContext',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Generate File Summary',
						name: 'generateFileSummary',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Screenshots',
						name: 'screenshots',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Project Context',
						name: 'projectContext',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Siblings Strings',
						name: 'siblingsStrings',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Retry On Qa Issues',
						name: 'retryOnQaIssues',
						type: 'boolean',
						default: false,
						description: undefined
					}
				]
			},
			{
				displayName: 'Basic mode (QA check action)',
				name: '_basicModeQaCheckAction',
				values: [
					{
						displayName: 'Mode',
						name: 'mode',
						type: 'options',
						default: 'basic',
						description: undefined,
						required: true,
						options: [
							{
								name: 'basic',
								value: 'basic'
							}
						]
					},
					{
						displayName: 'Evaluation Steps',
						name: 'evaluationSteps',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: undefined,
						placeholder: 'Add Item',
						options: [
							{
								displayName: 'Items',
								name: 'items',
								values: [
									{
										displayName: 'Value',
										name: '_value',
										type: 'string',
										default: '',
										description: undefined
									}
								]
							}
						],
						required: true
					},
					{
						displayName: 'Snippets',
						name: 'snippets',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getAiSnippetsByPlaceholderMulti'
						},
						default: [],
						description: undefined
					},
					{
						displayName: 'Glossary Terms',
						name: 'glossaryTerms',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Tm Suggestions',
						name: 'tmSuggestions',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'File Context',
						name: 'fileContext',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Screenshots',
						name: 'screenshots',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Project Context',
						name: 'projectContext',
						type: 'boolean',
						default: false,
						description: undefined
					}
				]
			},
			{
				displayName: 'Basic mode (advisor context review action)',
				name: '_basicModeAdvisorContextReviewAction',
				values: [
					{
						displayName: 'Mode',
						name: 'mode',
						type: 'options',
						default: 'basic',
						description: undefined,
						required: true,
						options: [
							{
								name: 'basic',
								value: 'basic'
							}
						]
					},
					{
						displayName: 'Public Project Description',
						name: 'publicProjectDescription',
						type: 'boolean',
						default: false,
						description: undefined,
						placeholder: 'true'
					}
				]
			},
			{
				displayName: 'Advanced mode',
				name: '_advancedMode',
				values: [
					{
						displayName: 'Mode',
						name: 'mode',
						type: 'options',
						default: 'advanced',
						description: undefined,
						required: true,
						options: [
							{
								name: 'advanced',
								value: 'advanced'
							}
						]
					},
					{
						displayName: 'Generate File Summary',
						name: 'generateFileSummary',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Glossary Terms',
						name: 'glossaryTerms',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Tm Suggestions',
						name: 'tmSuggestions',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Screenshots',
						name: 'screenshots',
						type: 'boolean',
						default: false,
						description: undefined
					},
					{
						displayName: 'Prompt',
						name: 'prompt',
						type: 'string',
						default: '',
						description: undefined,
						required: true
					},
					{
						displayName: 'Other Language Translations',
						name: 'otherLanguageTranslations',
						type: 'fixedCollection',
						default: {},
						description: '__Note:__ Not available for QA check action',
						placeholder: 'Add Field',
						options: [
							{
								displayName: 'Fields',
								name: 'fields',
								values: [
									{
										displayName: 'Is Enabled',
										name: 'isEnabled',
										type: 'boolean',
										default: true,
										description: undefined
									},
									{
										displayName: 'Language Ids',
										name: 'languageIds',
										type: 'multiOptions',
										typeOptions: {
											loadOptionsMethod: 'getLanguagesMulti'
										},
										default: [],
										description: 'Array of language ids. Get via [List Supported Languages](#operation/api.languages.getMany)'
									}
								]
							}
						]
					},
					{
						displayName: 'Retry On Qa Issues',
						name: 'retryOnQaIssues',
						type: 'boolean',
						default: false,
						description: 'Available only for pre-translate action'
					}
				]
			},
			{
				displayName: 'External mode',
				name: '_externalMode',
				values: [
					{
						displayName: 'Mode',
						name: 'mode',
						type: 'options',
						default: 'external',
						description: undefined,
						required: true,
						options: [
							{
								name: 'external',
								value: 'external'
							}
						]
					},
					{
						displayName: 'Identifier',
						name: 'identifier',
						type: 'string',
						default: '',
						description: 'Application identifier. Get via [List Applications](#operation/api.applications.installations.getMany)',
						required: true
					},
					{
						displayName: 'Key',
						name: 'key',
						type: 'string',
						default: '',
						description: 'Module key',
						required: true
					},
					{
						displayName: 'Options',
						name: 'json:options',
						type: 'json',
						default: '{}',
						description: 'Options to compile the prompt. Get from configurator'
					},
					{
						displayName: 'Retry On Qa Issues',
						name: 'retryOnQaIssues',
						type: 'boolean',
						default: false,
						description: 'Available only for pre-translate action and may be disabled by AI prompt provider'
					}
				]
			}
		],
		routing: {
			send: {
				preSend: [
					normalizeFieldBody
				],
				property: 'config',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Prompt Id',
		name: 'aiPromptId',
		required: true,
		description: 'AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiPrompts'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.delete'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Prompt Id',
		name: 'aiPromptId',
		required: true,
		description: 'AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.delete'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiPrompts'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.patch'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Prompt Id',
		name: 'aiPromptId',
		required: true,
		description: 'AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.patch'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiPrompts'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.providers.models.crowdin.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.providers.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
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
					'ai'
				],
				operation: [
					'api.ai.providers.getMany'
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
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Name',
		required: true,
		name: 'name',
		type: 'string',
		default: '',
		description: 'AI provider name',
		routing: {
			send: {
				property: 'name',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.post'
				]
			}
		},
		placeholder: 'OpenAI'
	},
	{
		displayName: 'Type',
		required: true,
		name: 'type',
		type: 'options',
		default: 'open_ai',
		description: 'AI provider type',
		options: [
			{
				name: 'open_ai',
				value: 'open_ai'
			},
			{
				name: 'azure_open_ai',
				value: 'azure_open_ai'
			},
			{
				name: 'google_gemini',
				value: 'google_gemini'
			},
			{
				name: 'google_gemini_ai_studio',
				value: 'google_gemini_ai_studio'
			},
			{
				name: 'mistral_ai',
				value: 'mistral_ai'
			},
			{
				name: 'anthropic',
				value: 'anthropic'
			},
			{
				name: 'x_ai',
				value: 'x_ai'
			},
			{
				name: 'watsonx',
				value: 'watsonx'
			},
			{
				name: 'deepseek',
				value: 'deepseek'
			},
			{
				name: 'microsoft_foundry',
				value: 'microsoft_foundry'
			},
			{
				name: 'custom_ai',
				value: 'custom_ai'
			}
		],
		routing: {
			send: {
				property: 'type',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.post'
				]
			}
		}
	},
	{
		displayName: 'Credentials',
		name: 'credentials',
		description: 'User’s own AI provider credentials.\n\n__Note__: Use only if `useSystemCredentials` is set to false.',
		default: {},
		type: 'fixedCollection',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.post'
				]
			}
		},
		options: [
			{
				displayName: 'OpenAI',
				name: '_openAi',
				values: [
					{
						displayName: 'Api Key',
						name: 'apiKey',
						type: 'string',
						default: '',
						required: true,
						typeOptions: {
							password: true
						}
					},
					{
						displayName: 'Base Url',
						name: 'baseUrl',
						type: 'string',
						default: '',
						description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
					},
					{
						displayName: 'Headers',
						name: 'json:headers',
						type: 'json',
						default: '{}',
						description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
					},
					{
						displayName: 'Send Custom Headers Only',
						name: 'sendCustomHeadersOnly',
						type: 'boolean',
						default: false,
						description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
					}
				]
			},
			{
				displayName: 'Azure OpenAI',
				name: '_azureOpenAi',
				values: [
					{
						displayName: 'Resource Name',
						name: 'resourceName',
						type: 'string',
						default: '',
						required: true
					},
					{
						displayName: 'Api Key',
						name: 'apiKey',
						type: 'string',
						default: '',
						required: true,
						typeOptions: {
							password: true
						}
					},
					{
						displayName: 'Deployment Name',
						name: 'deploymentName',
						type: 'string',
						default: '',
						required: true
					},
					{
						displayName: 'Api Version',
						name: 'apiVersion',
						type: 'string',
						default: '',
						required: true
					},
					{
						displayName: 'Base Url',
						name: 'baseUrl',
						type: 'string',
						default: '',
						description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
					},
					{
						displayName: 'Headers',
						name: 'json:headers',
						type: 'json',
						default: '{}',
						description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
					},
					{
						displayName: 'Send Custom Headers Only',
						name: 'sendCustomHeadersOnly',
						type: 'boolean',
						default: false,
						description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`api-key`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
					}
				]
			},
			{
				displayName: 'Google Gemini (Vertex AI)',
				name: '_googleGeminiVertexAi',
				values: [
					{
						displayName: 'Project',
						name: 'project',
						type: 'string',
						default: '',
						required: true
					},
					{
						displayName: 'Region',
						name: 'region',
						type: 'string',
						default: '',
						required: true
					},
					{
						displayName: 'Service Account Key',
						name: 'json:serviceAccountKey',
						type: 'json',
						default: '{}',
						description: 'Service account key. Required if `workloadIdentityFederationAudience` is not provided.'
					},
					{
						displayName: 'Workload Identity Federation Audience',
						name: 'workloadIdentityFederationAudience',
						type: 'string',
						default: '',
						description: 'Workload Identity Federation audience. Required if `serviceAccountKey` is not provided.'
					},
					{
						displayName: 'Service Account Email',
						name: 'serviceAccountEmail',
						type: 'string',
						default: '',
						description: 'Optional service account email to impersonate when using Workload Identity Federation.'
					},
					{
						displayName: 'Base Url',
						name: 'baseUrl',
						type: 'string',
						default: '',
						description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
					},
					{
						displayName: 'Headers',
						name: 'json:headers',
						type: 'json',
						default: '{}',
						description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
					},
					{
						displayName: 'Send Custom Headers Only',
						name: 'sendCustomHeadersOnly',
						type: 'boolean',
						default: false,
						description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header. Can\'t be used with `workloadIdentityFederationAudience`'
					}
				]
			},
			{
				displayName: 'Google Gemini (AI Studio)',
				name: '_googleGeminiAiStudio',
				values: [
					{
						displayName: 'Api Key',
						name: 'apiKey',
						type: 'string',
						default: '',
						description: 'API key from Google AI Studio',
						required: true,
						typeOptions: {
							password: true
						}
					},
					{
						displayName: 'Base Url',
						name: 'baseUrl',
						type: 'string',
						default: '',
						description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
					},
					{
						displayName: 'Headers',
						name: 'json:headers',
						type: 'json',
						default: '{}',
						description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
					},
					{
						displayName: 'Send Custom Headers Only',
						name: 'sendCustomHeadersOnly',
						type: 'boolean',
						default: false,
						description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`x-goog-api-key`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
					}
				]
			},
			{
				displayName: 'Mistral AI',
				name: '_mistralAi',
				values: [
					{
						displayName: 'Api Key',
						name: 'apiKey',
						type: 'string',
						default: '',
						required: true,
						typeOptions: {
							password: true
						}
					},
					{
						displayName: 'Base Url',
						name: 'baseUrl',
						type: 'string',
						default: '',
						description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
					},
					{
						displayName: 'Headers',
						name: 'json:headers',
						type: 'json',
						default: '{}',
						description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
					},
					{
						displayName: 'Send Custom Headers Only',
						name: 'sendCustomHeadersOnly',
						type: 'boolean',
						default: false,
						description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`, `Accept`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
					}
				]
			},
			{
				displayName: 'Anthropic',
				name: '_anthropic',
				values: [
					{
						displayName: 'Api Key',
						name: 'apiKey',
						type: 'string',
						default: '',
						required: true,
						typeOptions: {
							password: true
						}
					},
					{
						displayName: 'Base Url',
						name: 'baseUrl',
						type: 'string',
						default: '',
						description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
					},
					{
						displayName: 'Headers',
						name: 'json:headers',
						type: 'json',
						default: '{}',
						description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
					},
					{
						displayName: 'Send Custom Headers Only',
						name: 'sendCustomHeadersOnly',
						type: 'boolean',
						default: false,
						description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`x-api-key`, `anthropic-version`, `accept`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
					}
				]
			},
			{
				displayName: 'xAi',
				name: '_xAi',
				values: [
					{
						displayName: 'Api Key',
						name: 'apiKey',
						type: 'string',
						default: '',
						required: true,
						typeOptions: {
							password: true
						}
					},
					{
						displayName: 'Base Url',
						name: 'baseUrl',
						type: 'string',
						default: '',
						description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
					},
					{
						displayName: 'Headers',
						name: 'json:headers',
						type: 'json',
						default: '{}',
						description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
					},
					{
						displayName: 'Send Custom Headers Only',
						name: 'sendCustomHeadersOnly',
						type: 'boolean',
						default: false,
						description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
					}
				]
			},
			{
				displayName: 'IBM Watsonx',
				name: '_ibmWatsonx',
				values: [
					{
						displayName: 'Api Key',
						name: 'apiKey',
						type: 'string',
						default: '',
						required: true,
						typeOptions: {
							password: true
						}
					},
					{
						displayName: 'Project Id',
						name: 'projectId',
						type: 'string',
						default: '',
						required: true
					},
					{
						displayName: 'Region',
						name: 'region',
						type: 'string',
						default: '',
						required: true
					},
					{
						displayName: 'Base Url',
						name: 'baseUrl',
						type: 'string',
						default: '',
						description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
					},
					{
						displayName: 'Headers',
						name: 'json:headers',
						type: 'json',
						default: '{}',
						description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
					},
					{
						displayName: 'Send Custom Headers Only',
						name: 'sendCustomHeadersOnly',
						type: 'boolean',
						default: false,
						description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
					}
				]
			},
			{
				displayName: 'DeepSeek',
				name: '_deepSeek',
				values: [
					{
						displayName: 'Api Key',
						name: 'apiKey',
						type: 'string',
						default: '',
						required: true,
						typeOptions: {
							password: true
						}
					},
					{
						displayName: 'Base Url',
						name: 'baseUrl',
						type: 'string',
						default: '',
						description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
					},
					{
						displayName: 'Headers',
						name: 'json:headers',
						type: 'json',
						default: '{}',
						description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
					},
					{
						displayName: 'Send Custom Headers Only',
						name: 'sendCustomHeadersOnly',
						type: 'boolean',
						default: false,
						description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
					}
				]
			},
			{
				displayName: 'Microsoft Foundry',
				name: '_microsoftFoundry',
				values: [
					{
						displayName: 'Deployments',
						name: 'deployments',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Deployed models of the Foundry project. Each entry is self-contained — copy its Target URI and API key from the deployment details page in the Foundry portal (deployments of one project may live on different connected Azure resources)',
						placeholder: 'Add Item',
						options: [
							{
								displayName: 'Item',
								name: 'items',
								values: [
									{
										displayName: 'Deployment Name',
										name: 'deploymentName',
										type: 'string',
										default: '',
										description: 'Deployment name (used as the model id)',
										required: true
									},
									{
										displayName: 'Target Uri',
										name: 'targetUri',
										type: 'string',
										default: '',
										description: 'Deployment Target URI (its path encodes the API the deployment is served by, e.g. /anthropic/v1/messages or /openai/v1/chat/completions)',
										required: true
									},
									{
										displayName: 'Api Key',
										name: 'apiKey',
										type: 'string',
										default: '',
										description: 'API key of the Azure resource hosting the deployment',
										required: true,
										typeOptions: {
											password: true
										}
									}
								]
							}
						],
						required: true
					},
					{
						displayName: 'Headers',
						name: 'json:headers',
						type: 'json',
						default: '{}',
						description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
					},
					{
						displayName: 'Send Custom Headers Only',
						name: 'sendCustomHeadersOnly',
						type: 'boolean',
						default: false,
						description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`api-key` on the OpenAI route, `x-api-key`, `anthropic-version` and `accept` on the Anthropic route) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
					}
				]
			},
			{
				displayName: 'Custom AI',
				name: '_customAi',
				values: [
					{
						displayName: 'Identifier',
						name: 'identifier',
						type: 'string',
						default: '',
						description: 'Crowdin App identifier',
						required: true
					},
					{
						displayName: 'Key',
						name: 'key',
						type: 'string',
						default: '',
						description: 'AI Provider module key',
						required: true
					}
				]
			}
		],
		routing: {
			send: {
				preSend: [
					normalizeFieldBody
				],
				property: 'credentials',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		}
	},
	{
		displayName: 'Is Enabled',
		name: 'isEnabled',
		type: 'boolean',
		default: true,
		description: 'Defines whether to AI provider is enabled.',
		routing: {
			send: {
				property: 'isEnabled',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.post'
				]
			}
		}
	},
	{
		displayName: 'Use System Credentials',
		name: 'useSystemCredentials',
		type: 'boolean',
		default: false,
		description: 'Enables the paid service AI provider via Crowdin.\n\n__Note__: Set to true if `credentials` is not provided. Not supported for `custom_ai`, `x_ai`, `watsonx`, `deepseek`, `microsoft_foundry` and `google_gemini_ai_studio` types.',
		routing: {
			send: {
				property: 'useSystemCredentials',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.post'
				]
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Provider Id',
		name: 'aiProviderId',
		required: true,
		description: 'AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiProviders'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.delete'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Provider Id',
		name: 'aiProviderId',
		required: true,
		description: 'AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.delete'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiProviders'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.patch'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Provider Id',
		name: 'aiProviderId',
		required: true,
		description: 'AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.patch'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiProviders'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.providers.models.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Provider Id',
		name: 'aiProviderId',
		required: true,
		description: 'AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.providers.models.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiProviders'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.providers.supported-models.crowdin.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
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
					'ai'
				],
				operation: [
					'api.ai.providers.supported-models.crowdin.getMany'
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
		displayName: 'Provider Type',
		name: 'providerType',
		description: 'Filter by provider type',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'providerType',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.providers.supported-models.crowdin.getMany'
				]
			}
		},
		placeholder: 'open_ai'
	},
	{
		displayName: 'Enabled',
		name: 'enabled',
		description: 'Filter by enabled providers',
		default: true,
		type: 'boolean',
		routing: {
			send: {
				type: 'query',
				property: 'enabled',
				value: '={{ $value }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.providers.supported-models.crowdin.getMany'
				]
			}
		}
	},
	{
		displayName: 'Order By',
		name: 'orderBy',
		description: 'Read more about [sorting rules](#section/Introduction/Sorting)',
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
					'ai'
				],
				operation: [
					'api.ai.providers.supported-models.crowdin.getMany'
				]
			}
		},
		placeholder: 'knowledgeCutoff desc'
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.reports.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Body',
		name: '_body',
		description: 'Select configuration type',
		default: {},
		type: 'fixedCollection',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.reports.post'
				]
			}
		},
		options: [
			{
				displayName: 'Tokens Usage Raw Data',
				name: '_tokensUsageRawData',
				values: [
					{
						displayName: 'Type',
						name: 'type',
						type: 'options',
						default: 'tokens-usage-raw-data',
						description: undefined,
						required: true,
						options: [
							{
								name: 'tokens-usage-raw-data',
								value: 'tokens-usage-raw-data'
							}
						],
						placeholder: 'tokens-usage-raw-data'
					},
					{
						displayName: 'Schema',
						name: 'schema',
						type: 'fixedCollection',
						default: {},
						description: 'The generated file holds one record per AI call: when it happened, the project, prompt, provider and model behind it, the user charged for it, and its input tokens, output tokens and cost',
						options: [
							{
								displayName: 'General',
								name: '_aiReportTokensRawUsageGeneral',
								values: [
									{
										displayName: 'Date From',
										name: 'dateTime:dateFrom',
										type: 'dateTime',
										default: '',
										description: 'Report date from in UTC, ISO 8601',
										placeholder: '2024-01-23T07:00:14+00:00',
										required: true
									},
									{
										displayName: 'Date To',
										name: 'dateTime:dateTo',
										type: 'dateTime',
										default: '',
										description: 'Report date to in UTC, ISO 8601. Part of the period, so a whole day runs from `00:00:00` to `23:59:59`',
										placeholder: '2024-09-27T07:00:14+00:00',
										required: true
									},
									{
										displayName: 'Format',
										name: 'format',
										type: 'options',
										default: '',
										description: '`csv` is a header row plus one data row per record; `json` wraps the same records and echoes the filters the report was built with',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'json',
												value: 'json'
											},
											{
												name: 'csv',
												value: 'csv'
											}
										],
										placeholder: 'json'
									},
									{
										displayName: 'Project Ids',
										name: 'projectIds',
										type: 'multiOptions',
										typeOptions: {
											loadOptionsMethod: 'getProjectsMulti'
										},
										default: [],
										description: 'Count only usage from these projects, ids via [List Projects](#operation/api.projects.getMany). Organization-level AI usage belongs to no project, so it drops out once this filter is set'
									},
									{
										displayName: 'Prompt Ids',
										name: 'promptIds',
										type: 'multiOptions',
										typeOptions: {
											loadOptionsMethod: 'getAiPromptsMulti'
										},
										default: [],
										description: 'Count only usage made through these AI prompts, ids via [List AI Prompts](#operation/api.ai.prompts.getMany)'
									},
									{
										displayName: 'User Ids',
										name: 'userIds',
										type: 'multiOptions',
										typeOptions: {
											loadOptionsMethod: 'getUsersMulti'
										},
										default: [],
										description: 'Count only usage by these users; by default everyone in the organization is included'
									},
									{
										displayName: 'Language Ids',
										name: 'languageIds',
										type: 'multiOptions',
										typeOptions: {
											loadOptionsMethod: 'getLanguagesMulti'
										},
										default: [],
										description: 'Count only usage targeting these languages, ids via [List Supported Languages](#operation/api.languages.getMany). Usage without a target language drops out once this filter is set'
									}
								]
							}
						],
						required: true
					}
				]
			},
			{
				displayName: 'Costs By Users',
				name: '_costsByUsers',
				values: [
					{
						displayName: 'Type',
						name: 'type',
						type: 'options',
						default: 'costs-by-users',
						description: undefined,
						required: true,
						options: [
							{
								name: 'costs-by-users',
								value: 'costs-by-users'
							}
						],
						placeholder: 'costs-by-users'
					},
					{
						displayName: 'Schema',
						name: 'schema',
						type: 'fixedCollection',
						default: {},
						description: 'The generated file holds one row per user: `userId`, `userFullName` and `totalCost`, their AI spend for the period in USD; users who made no AI calls in it are omitted. Pass a calendar day or month with no filters to get exactly the figures the AI Usage page shows',
						options: [
							{
								displayName: 'General',
								name: '_aiReportCostsByUsersGeneral',
								values: [
									{
										displayName: 'Date From',
										name: 'dateTime:dateFrom',
										type: 'dateTime',
										default: '',
										description: 'Report date from in UTC, ISO 8601',
										placeholder: '2024-01-23T07:00:14+00:00',
										required: true
									},
									{
										displayName: 'Date To',
										name: 'dateTime:dateTo',
										type: 'dateTime',
										default: '',
										description: 'Report date to in UTC, ISO 8601. Part of the period, so a whole day runs from `00:00:00` to `23:59:59`',
										placeholder: '2024-09-27T07:00:14+00:00',
										required: true
									},
									{
										displayName: 'Format',
										name: 'format',
										type: 'options',
										default: '',
										description: '`csv` is a header row plus one data row per record; `json` wraps the same records and echoes the filters the report was built with',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'json',
												value: 'json'
											},
											{
												name: 'csv',
												value: 'csv'
											}
										],
										placeholder: 'json'
									},
									{
										displayName: 'Project Ids',
										name: 'projectIds',
										type: 'multiOptions',
										typeOptions: {
											loadOptionsMethod: 'getProjectsMulti'
										},
										default: [],
										description: 'Count only usage from these projects, ids via [List Projects](#operation/api.projects.getMany). Organization-level AI usage belongs to no project, so it drops out once this filter is set'
									},
									{
										displayName: 'Prompt Ids',
										name: 'promptIds',
										type: 'multiOptions',
										typeOptions: {
											loadOptionsMethod: 'getAiPromptsMulti'
										},
										default: [],
										description: 'Count only usage made through these AI prompts, ids via [List AI Prompts](#operation/api.ai.prompts.getMany)'
									},
									{
										displayName: 'User Ids',
										name: 'userIds',
										type: 'multiOptions',
										typeOptions: {
											loadOptionsMethod: 'getUsersMulti'
										},
										default: [],
										description: 'Count only usage by these users; by default everyone in the organization is included'
									}
								]
							}
						],
						required: true
					}
				]
			}
		],
		routing: {
			send: {
				preSend: [
					normalizeRootBody
				],
				property: '_body',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.reports.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Report Id',
		name: 'aiReportId',
		required: true,
		description: 'AI Report Identifier, consists of 36 characters',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.reports.get'
				]
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.reports.download.download'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Report Id',
		name: 'aiReportId',
		required: true,
		description: 'AI Report Identifier, consists of 36 characters',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.reports.download.download'
				]
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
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
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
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
		displayName: 'Request Id',
		name: 'requestId',
		description: 'Filter by request identifier',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'requestId',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		},
		placeholder: '9d3b1c4e-2f3a-4b5c-8d6e-7f8a9b0c1d2e'
	},
	{
		displayName: 'Project Id',
		name: 'projectId',
		description: 'Filter by project. Get via [List Projects](#operation/api.projects.getMany)',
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
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		description: 'Filter by the user attributed to the AI request (not the `userId` path parameter). Get via [List Users](#operation/api.users.getMany)',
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
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Provider Id',
		name: 'aiProviderId',
		description: 'Filter by AI provider. Get via [List AI Providers](#operation/api.ai.providers.getMany)',
		default: '',
		type: 'options',
		routing: {
			send: {
				type: 'query',
				property: 'aiProviderId',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiProviders'
		}
	},
	{
		displayName: 'Model',
		name: 'model',
		description: 'Filter by model name',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'model',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		},
		placeholder: 'claude-fable-5'
	},
	{
		displayName: 'Source Action',
		name: 'sourceAction',
		description: 'Filter by the feature or channel that produced the request. One of:\n\n * `ai_gateway` - AI Gateway API\n * `ai_proxy` - AI Proxy API\n * `ai_translate_strings` - AI Translate Strings API\n * `ai_file_translate` - AI File Translations API\n * `ai_prompt_completion` - AI Prompt Completion API\n * `pre_translate:manual` - Auto-Translation (manual)\n * `pre_translate:workflow` - Auto-Translation (workflow)\n * `ai_alignment` - Glossary Alignment (Enterprise only)\n * `qa_check` - QA Check\n * `ai_suggestion` - AI suggestion\n * `advisor` - Context Advisor',
		default: '',
		type: 'options',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'ai_proxy',
				value: 'ai_proxy'
			},
			{
				name: 'ai_gateway',
				value: 'ai_gateway'
			},
			{
				name: 'ai_translate_strings',
				value: 'ai_translate_strings'
			},
			{
				name: 'ai_file_translate',
				value: 'ai_file_translate'
			},
			{
				name: 'ai_prompt_completion',
				value: 'ai_prompt_completion'
			},
			{
				name: 'pre_translate:manual',
				value: 'pre_translate:manual'
			},
			{
				name: 'pre_translate:workflow',
				value: 'pre_translate:workflow'
			},
			{
				name: 'ai_alignment',
				value: 'ai_alignment'
			},
			{
				name: 'qa_check',
				value: 'qa_check'
			},
			{
				name: 'ai_suggestion',
				value: 'ai_suggestion'
			},
			{
				name: 'advisor',
				value: 'advisor'
			}
		],
		routing: {
			send: {
				type: 'query',
				property: 'sourceAction',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		}
	},
	{
		displayName: 'Prompt Action',
		name: 'promptAction',
		description: 'Filter by prompt action, e.g. `pre_translate`, `qa_check`, `advisor_context_review`, or a `custom:`-prefixed value',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'promptAction',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		},
		placeholder: 'qa_check'
	},
	{
		displayName: 'Statuses',
		name: 'statuses',
		description: 'Filter by status, comma-separated',
		default: 'success,error',
		type: 'json',
		routing: {
			send: {
				type: 'query',
				property: 'statuses',
				value: '={{ $value }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		}
	},
	{
		displayName: 'System Credentials',
		name: 'systemCredentials',
		description: 'Filter by whether the request used system-provided credentials',
		default: true,
		type: 'boolean',
		routing: {
			send: {
				type: 'query',
				property: 'systemCredentials',
				value: '={{ $value }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		}
	},
	{
		displayName: 'Is Auto Triggered',
		name: 'isAutoTriggered',
		description: 'Filter by whether the request was triggered automatically (e.g. by a workflow) rather than by an interactive user action',
		default: true,
		type: 'boolean',
		routing: {
			send: {
				type: 'query',
				property: 'isAutoTriggered',
				value: '={{ $value }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		}
	},
	{
		displayName: 'Token Name',
		name: 'tokenName',
		description: 'Filter by the name of the personal access token used to authenticate the request',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'tokenName',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		}
	},
	{
		displayName: 'Oauth Client Id',
		name: 'oauthClientId',
		description: 'Filter by the OAuth application that authenticated the request, matched on its `client_id`. Returned as `oauthClientId` on each log entry.',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'oauthClientId',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		}
	},
	{
		displayName: 'Created After',
		name: 'dateTime:createdAfter',
		description: 'Return logs created after this date (ISO 8601)',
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
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		},
		placeholder: '2026-07-01T10:41:33+00:00'
	},
	{
		displayName: 'Created Before',
		name: 'dateTime:createdBefore',
		description: 'Return logs created before this date (ISO 8601)',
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
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
				]
			}
		},
		placeholder: '2026-07-31T23:59:59+00:00'
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Format',
		name: 'format',
		type: 'options',
		default: '',
		description: 'Format of the exported file. One of: `csv`. Default is `csv`',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'csv',
				value: 'csv'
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
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		}
	},
	{
		displayName: 'Request Id',
		name: 'requestId',
		type: 'string',
		default: '',
		description: 'Filter results to the log entry with this request identifier',
		routing: {
			send: {
				property: 'requestId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		},
		placeholder: '9d3b1c4e-2f3a-4b5c-8d6e-7f8a9b0c1d2e'
	},
	{
		displayName: 'Project Id',
		name: 'projectId',
		type: 'options',
		default: '',
		description: 'Filter results to requests made in this project. Get via [List Projects](#operation/api.projects.getMany)',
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
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		type: 'options',
		default: '',
		description: 'Filter results to requests attributed to this user. Get via [List Users](#operation/api.users.getMany)',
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
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Ai Provider Id',
		name: 'aiProviderId',
		type: 'options',
		default: '',
		description: 'Filter results to requests served by this AI provider. Get via [List AI Providers](#operation/api.ai.providers.getMany)',
		routing: {
			send: {
				property: 'aiProviderId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getAiProviders'
		}
	},
	{
		displayName: 'Model',
		name: 'model',
		type: 'string',
		default: '',
		description: 'Filter results to requests made with this AI model',
		routing: {
			send: {
				property: 'model',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		},
		placeholder: 'gpt-5.6-sol'
	},
	{
		displayName: 'Source Action',
		name: 'sourceAction',
		type: 'options',
		default: '',
		description: 'The feature or channel that produced an AI request',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'ai_proxy',
				value: 'ai_proxy'
			},
			{
				name: 'ai_gateway',
				value: 'ai_gateway'
			},
			{
				name: 'ai_translate_strings',
				value: 'ai_translate_strings'
			},
			{
				name: 'ai_file_translate',
				value: 'ai_file_translate'
			},
			{
				name: 'ai_prompt_completion',
				value: 'ai_prompt_completion'
			},
			{
				name: 'pre_translate:manual',
				value: 'pre_translate:manual'
			},
			{
				name: 'pre_translate:workflow',
				value: 'pre_translate:workflow'
			},
			{
				name: 'ai_alignment',
				value: 'ai_alignment'
			},
			{
				name: 'qa_check',
				value: 'qa_check'
			},
			{
				name: 'ai_suggestion',
				value: 'ai_suggestion'
			},
			{
				name: 'advisor',
				value: 'advisor'
			}
		],
		routing: {
			send: {
				property: 'sourceAction',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		}
	},
	{
		displayName: 'Prompt Action',
		name: 'promptAction',
		type: 'string',
		default: '',
		description: 'Filter results to requests made for this prompt action, e.g. `pre_translate`, `qa_check`, `source_qa_check` (Crowdin Enterprise only), `advisor_context_review`, or a `custom:`-prefixed value',
		routing: {
			send: {
				property: 'promptAction',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		},
		placeholder: 'qa_check'
	},
	{
		displayName: 'Statuses',
		name: 'statuses',
		type: 'multiOptions',
		default: [],
		description: 'Filter results to requests in any of these statuses',
		routing: {
			send: {
				property: 'statuses',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		},
		options: [
			{
				name: 'pending',
				value: 'pending'
			},
			{
				name: 'success',
				value: 'success'
			},
			{
				name: 'error',
				value: 'error'
			},
			{
				name: 'timeout',
				value: 'timeout'
			}
		]
	},
	{
		displayName: 'Token Name',
		name: 'tokenName',
		type: 'string',
		default: '',
		description: 'Filter results to requests authenticated with a personal access token of this name',
		routing: {
			send: {
				property: 'tokenName',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		},
		placeholder: 'Token name'
	},
	{
		displayName: 'Oauth Client Id',
		name: 'oauthClientId',
		type: 'string',
		default: '',
		description: 'Filter results to requests authenticated by the OAuth application with this `client_id`',
		routing: {
			send: {
				property: 'oauthClientId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		},
		placeholder: 'gpbccUFxAKZDrLm5Nq8t'
	},
	{
		displayName: 'System Credentials',
		name: 'systemCredentials',
		type: 'boolean',
		default: true,
		description: 'If `true`, only requests that used system-provided credentials are exported',
		routing: {
			send: {
				property: 'systemCredentials',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		}
	},
	{
		displayName: 'Is Auto Triggered',
		name: 'isAutoTriggered',
		type: 'boolean',
		default: true,
		description: 'If `true`, only requests triggered automatically rather than by an interactive user action are exported',
		routing: {
			send: {
				property: 'isAutoTriggered',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		}
	},
	{
		displayName: 'Created After',
		name: 'dateTime:createdAfter',
		type: 'dateTime',
		default: '',
		description: 'Filter results to requests logged after this date, in ISO 8601 format',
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
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		},
		placeholder: '2026-07-01T10:41:33+00:00'
	},
	{
		displayName: 'Created Before',
		name: 'dateTime:createdBefore',
		type: 'dateTime',
		default: '',
		description: 'Filter results to requests logged before this date, in ISO 8601 format',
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
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.post'
				]
			}
		},
		placeholder: '2026-07-31T23:59:59+00:00'
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Export Id',
		name: 'exportId',
		required: true,
		description: 'ID of the AI request logs export, 36 characters. Get via [Export AI Request Logs](#operation/api.ai.requestLogs.exports.post)',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.get'
				]
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.download'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Export Id',
		name: 'exportId',
		required: true,
		description: 'ID of the AI request logs export, 36 characters. Get via [Export AI Request Logs](#operation/api.ai.requestLogs.exports.post)',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.requestLogs.exports.download'
				]
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.settings.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.translate.strings.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Body',
		name: '_body',
		description: 'Select configuration type',
		default: {},
		type: 'fixedCollection',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.translate.strings.post'
				]
			}
		},
		options: [
			{
				displayName: 'Ai Translate By Prompt Form',
				name: '_aiTranslateByPromptForm',
				values: [
					{
						displayName: 'Strings',
						name: 'strings',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Array of strings to translate (max 500 strings, each max 10000 characters)',
						placeholder: 'Add Item',
						options: [
							{
								displayName: 'Items',
								name: 'items',
								values: [
									{
										displayName: 'Value',
										name: '_value',
										type: 'string',
										default: '',
										description: undefined
									}
								]
							}
						],
						required: true
					},
					{
						displayName: 'Source Language Id',
						name: 'sourceLanguageId',
						type: 'options',
						default: '',
						description: 'Source Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany). If not specified, auto-detection will be used.',
						typeOptions: {
							loadOptionsMethod: 'getLanguages'
						}
					},
					{
						displayName: 'Target Language Id',
						name: 'targetLanguageId',
						type: 'options',
						default: '',
						description: 'Target Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany)',
						required: true,
						typeOptions: {
							loadOptionsMethod: 'getLanguages'
						}
					},
					{
						displayName: 'Tm Ids',
						name: 'tmIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getTranslationMemoriesMulti'
						},
						default: [],
						description: 'Array of Translation Memory Identifiers. Get via [List TMs](#operation/api.tms.getMany)'
					},
					{
						displayName: 'Glossary Ids',
						name: 'glossaryIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getGlossariesMulti'
						},
						default: [],
						description: 'Array of Glossary Identifiers. Get via [List Glossaries](#operation/api.glossaries.getMany)'
					},
					{
						displayName: 'Style Guide Ids',
						name: 'styleGuideIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getStyleGuidesMulti'
						},
						default: [],
						description: 'Array of Style Guide Identifiers. Get via [List Style Guides](#operation/api.style-guides.getMany)'
					},
					{
						displayName: 'Instructions',
						name: 'instructions',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Custom instructions for translation',
						placeholder: 'Add Item',
						options: [
							{
								displayName: 'Items',
								name: 'items',
								values: [
									{
										displayName: 'Value',
										name: '_value',
										type: 'string',
										default: '',
										description: undefined
									}
								]
							}
						]
					},
					{
						displayName: 'Attachment Ids',
						name: 'attachmentIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getStoragesMulti'
						},
						default: [],
						description: 'Storage IDs of images to pass to AI as attachments (max 10). Get via [List Storages](#operation/api.storages.getMany)\n\nOnly image files are allowed:\n * jpeg\n * jpg\n * png\n * gif\n * webp'
					},
					{
						displayName: 'Ai Prompt Id',
						name: 'aiPromptId',
						type: 'options',
						default: '',
						description: 'Pre-Translation Prompt Identifier. Get via [List Prompts](#operation/api.ai.prompts.getMany)\n\n__Note:__ Can\'t be used with `aiProviderId` or `aiModelId` in same request',
						required: true,
						typeOptions: {
							loadOptionsMethod: 'getAiPrompts'
						}
					}
				]
			},
			{
				displayName: 'Ai Translate By Provider Model Form',
				name: '_aiTranslateByProviderModelForm',
				values: [
					{
						displayName: 'Strings',
						name: 'strings',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Array of strings to translate (max 500 strings, each max 10000 characters)',
						placeholder: 'Add Item',
						options: [
							{
								displayName: 'Items',
								name: 'items',
								values: [
									{
										displayName: 'Value',
										name: '_value',
										type: 'string',
										default: '',
										description: undefined
									}
								]
							}
						],
						required: true
					},
					{
						displayName: 'Source Language Id',
						name: 'sourceLanguageId',
						type: 'options',
						default: '',
						description: 'Source Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany). If not specified, auto-detection will be used.',
						typeOptions: {
							loadOptionsMethod: 'getLanguages'
						}
					},
					{
						displayName: 'Target Language Id',
						name: 'targetLanguageId',
						type: 'options',
						default: '',
						description: 'Target Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany)',
						required: true,
						typeOptions: {
							loadOptionsMethod: 'getLanguages'
						}
					},
					{
						displayName: 'Tm Ids',
						name: 'tmIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getTranslationMemoriesMulti'
						},
						default: [],
						description: 'Array of Translation Memory Identifiers. Get via [List TMs](#operation/api.tms.getMany)'
					},
					{
						displayName: 'Glossary Ids',
						name: 'glossaryIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getGlossariesMulti'
						},
						default: [],
						description: 'Array of Glossary Identifiers. Get via [List Glossaries](#operation/api.glossaries.getMany)'
					},
					{
						displayName: 'Style Guide Ids',
						name: 'styleGuideIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getStyleGuidesMulti'
						},
						default: [],
						description: 'Array of Style Guide Identifiers. Get via [List Style Guides](#operation/api.style-guides.getMany)'
					},
					{
						displayName: 'Instructions',
						name: 'instructions',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Custom instructions for translation',
						placeholder: 'Add Item',
						options: [
							{
								displayName: 'Items',
								name: 'items',
								values: [
									{
										displayName: 'Value',
										name: '_value',
										type: 'string',
										default: '',
										description: undefined
									}
								]
							}
						]
					},
					{
						displayName: 'Attachment Ids',
						name: 'attachmentIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getStoragesMulti'
						},
						default: [],
						description: 'Storage IDs of images to pass to AI as attachments (max 10). Get via [List Storages](#operation/api.storages.getMany)\n\nOnly image files are allowed:\n * jpeg\n * jpg\n * png\n * gif\n * webp'
					},
					{
						displayName: 'Ai Provider Id',
						name: 'aiProviderId',
						type: 'options',
						default: '',
						description: 'AI Provider Identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany)\n\n__Note:__ Must be used together with `aiModelId`. Can\'t be used with `aiPromptId` in same request',
						required: true,
						typeOptions: {
							loadOptionsMethod: 'getAiProviders'
						}
					},
					{
						displayName: 'Ai Model Id',
						name: 'aiModelId',
						type: 'options',
						default: '',
						description: 'AI Model ID. Get via [List AI Provider Models](#operation/api.ai.providers.models.getMany)\n\n__Note:__ Must be used together with `aiProviderId`. Can\'t be used with `aiPromptId` in same request',
						required: true,
						typeOptions: {
							loadOptionsMethod: 'getAiProviderModels',
							loadOptionsDependsOn: [
								'aiProviderId'
							]
						}
					}
				]
			}
		],
		routing: {
			send: {
				preSend: [
					normalizeRootBody
				],
				property: '_body',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		}
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.usage.members.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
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
					'ai'
				],
				operation: [
					'api.ai.usage.members.getMany'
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
		displayName: 'User Ids',
		name: 'userIds',
		description: 'Filter by user identifier, comma-separated. Get via [List Project Members](#operation/api.projects.members.getMany)',
		default: [],
		type: 'multiOptions',
		routing: {
			send: {
				type: 'query',
				property: 'userIds',
				value: '={{ $value.length ? $value.join(\',\') : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.usage.members.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsersMulti'
		}
	},
	{
		displayName: 'Order By',
		name: 'orderBy',
		description: 'Read more about [sorting rules](#section/Introduction/Sorting)',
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
					'ai'
				],
				operation: [
					'api.ai.usage.members.getMany'
				]
			}
		},
		placeholder: 'dailyCostSpent desc'
	},
	{
		displayName: 'User Id',
		name: 'userId',
		required: true,
		description: 'User Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.usage.members.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getUsers'
		}
	},
	{
		displayName: 'Member Id',
		name: 'memberId',
		required: true,
		description: 'User Identifier. Get via [List Project Members](#operation/api.projects.members.getMany) or via [Get Authenticated User](#operation/api.user.get) for own usage',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.usage.members.get'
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
		required: true,
		description: 'Project Identifier. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.projects.ai.settings.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.patch'
				]
			}
		},
		options: [
			{
				displayName: 'Description',
				name: 'description',
				type: 'string',
				default: '',
				description: 'The description must be unique and must be between 3 and 255 characters.',
				placeholder: 'Product description'
			},
			{
				displayName: 'Placeholder',
				name: 'placeholder',
				type: 'string',
				default: '',
				description: 'The placeholder must be unique and must start with `%custom:` and end with `%`. Allowed characters: `a-z`, `A-Z`, `0-9`, `-`. The full length must not exceed 255 characters.',
				placeholder: '%custom:productDescription%'
			},
			{
				displayName: 'Value',
				name: 'value',
				type: 'string',
				default: '',
				description: 'The text that will be utilized in the prompt. The value must not exceed 4000 characters.',
				placeholder: 'The product is the professional consulting service that transform challenges into opportunities.'
			}
		],
		routing: {
			send: {
				type: 'body',
				value: '={{ $value }}'
			}
		}
	},
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.prompts.patch'
				]
			}
		},
		options: [
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'AI prompt name',
				placeholder: 'Pre-translate prompt'
			},
			{
				displayName: 'Action',
				name: 'action',
				type: 'string',
				default: '',
				description: 'AI prompt action, a built-in one or a custom one'
			},
			{
				displayName: 'Ai Provider Id',
				name: 'aiProviderId',
				type: 'options',
				default: '',
				description: 'AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany)',
				typeOptions: {
					loadOptionsMethod: 'getAiProviders'
				}
			},
			{
				displayName: 'Ai Model Id',
				name: 'aiModelId',
				type: 'options',
				default: '',
				description: 'Ai Model id. Get via [List AI Provider Models](#operation/api.ai.providers.models.getMany)',
				typeOptions: {
					loadOptionsMethod: 'getAiProviderModels',
					loadOptionsDependsOn: [
						'aiProviderId'
					]
				}
			},
			{
				displayName: 'Enabled Project Ids',
				name: 'enabledProjectIds',
				type: 'multiOptions',
				default: [],
				description: 'Array of project ids. Get via [List Projects](#operation/api.projects.getMany)',
				typeOptions: {
					loadOptionsMethod: 'getProjectsMulti'
				}
			},
			{
				displayName: 'Config',
				name: 'config',
				description: 'AI prompt configuration',
				default: {},
				type: 'fixedCollection',
				options: [
					{
						name: '_basicModePreTranslateAction',
						displayName: 'Basic mode (pre-translate action)',
						values: [
							{
								displayName: 'Mode',
								name: 'mode',
								type: 'options',
								default: 'basic',
								description: undefined,
								required: true,
								options: [
									{
										name: 'basic',
										value: 'basic'
									}
								]
							},
							{
								displayName: 'Snippets',
								name: 'snippets',
								type: 'multiOptions',
								typeOptions: {
									loadOptionsMethod: 'getAiSnippetsByPlaceholderMulti'
								},
								default: [],
								description: 'Array of snippets. Get via [List AI Snippets](#operation/api.ai.snippets.getMany)'
							},
							{
								displayName: 'Other Language Translations',
								name: 'otherLanguageTranslations',
								type: 'fixedCollection',
								default: {},
								description: undefined,
								placeholder: 'Add Field',
								options: [
									{
										name: 'fields',
										displayName: 'Fields',
										values: [
											{
												displayName: 'Is Enabled',
												name: 'isEnabled',
												type: 'boolean',
												default: true,
												description: undefined
											},
											{
												displayName: 'Language Ids',
												name: 'languageIds',
												type: 'multiOptions',
												typeOptions: {
													loadOptionsMethod: 'getLanguagesMulti'
												},
												default: [],
												description: 'Array of language ids. Get via [List Supported Languages](#operation/api.languages.getMany)'
											}
										]
									}
								]
							},
							{
								displayName: 'Glossary Terms',
								name: 'glossaryTerms',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Tm Suggestions',
								name: 'tmSuggestions',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'File Context',
								name: 'fileContext',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Generate File Summary',
								name: 'generateFileSummary',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Screenshots',
								name: 'screenshots',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Project Context',
								name: 'projectContext',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Siblings Strings',
								name: 'siblingsStrings',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Retry On Qa Issues',
								name: 'retryOnQaIssues',
								type: 'boolean',
								default: false,
								description: undefined
							}
						]
					},
					{
						name: '_basicModeQaCheckAction',
						displayName: 'Basic mode (QA check action)',
						values: [
							{
								displayName: 'Mode',
								name: 'mode',
								type: 'options',
								default: 'basic',
								description: undefined,
								required: true,
								options: [
									{
										name: 'basic',
										value: 'basic'
									}
								]
							},
							{
								displayName: 'Evaluation Steps',
								name: 'evaluationSteps',
								type: 'fixedCollection',
								typeOptions: {
									multipleValues: true
								},
								default: {},
								description: undefined,
								placeholder: 'Add Item',
								options: [
									{
										name: 'items',
										displayName: 'Items',
										values: [
											{
												displayName: 'Value',
												name: '_value',
												type: 'string',
												default: '',
												description: undefined
											}
										]
									}
								],
								required: true
							},
							{
								displayName: 'Snippets',
								name: 'snippets',
								type: 'multiOptions',
								typeOptions: {
									loadOptionsMethod: 'getAiSnippetsByPlaceholderMulti'
								},
								default: [],
								description: undefined
							},
							{
								displayName: 'Glossary Terms',
								name: 'glossaryTerms',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Tm Suggestions',
								name: 'tmSuggestions',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'File Context',
								name: 'fileContext',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Screenshots',
								name: 'screenshots',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Project Context',
								name: 'projectContext',
								type: 'boolean',
								default: false,
								description: undefined
							}
						]
					},
					{
						name: '_basicModeAdvisorContextReviewAction',
						displayName: 'Basic mode (advisor context review action)',
						values: [
							{
								displayName: 'Mode',
								name: 'mode',
								type: 'options',
								default: 'basic',
								description: undefined,
								required: true,
								options: [
									{
										name: 'basic',
										value: 'basic'
									}
								]
							},
							{
								displayName: 'Public Project Description',
								name: 'publicProjectDescription',
								type: 'boolean',
								default: false,
								description: undefined,
								placeholder: 'true'
							}
						]
					},
					{
						name: '_advancedMode',
						displayName: 'Advanced mode',
						values: [
							{
								displayName: 'Mode',
								name: 'mode',
								type: 'options',
								default: 'advanced',
								description: undefined,
								required: true,
								options: [
									{
										name: 'advanced',
										value: 'advanced'
									}
								]
							},
							{
								displayName: 'Generate File Summary',
								name: 'generateFileSummary',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Glossary Terms',
								name: 'glossaryTerms',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Tm Suggestions',
								name: 'tmSuggestions',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Screenshots',
								name: 'screenshots',
								type: 'boolean',
								default: false,
								description: undefined
							},
							{
								displayName: 'Prompt',
								name: 'prompt',
								type: 'string',
								default: '',
								description: undefined,
								required: true
							},
							{
								displayName: 'Other Language Translations',
								name: 'otherLanguageTranslations',
								type: 'fixedCollection',
								default: {},
								description: '__Note:__ Not available for QA check action',
								placeholder: 'Add Field',
								options: [
									{
										name: 'fields',
										displayName: 'Fields',
										values: [
											{
												displayName: 'Is Enabled',
												name: 'isEnabled',
												type: 'boolean',
												default: true,
												description: undefined
											},
											{
												displayName: 'Language Ids',
												name: 'languageIds',
												type: 'multiOptions',
												typeOptions: {
													loadOptionsMethod: 'getLanguagesMulti'
												},
												default: [],
												description: 'Array of language ids. Get via [List Supported Languages](#operation/api.languages.getMany)'
											}
										]
									}
								]
							},
							{
								displayName: 'Retry On Qa Issues',
								name: 'retryOnQaIssues',
								type: 'boolean',
								default: false,
								description: 'Available only for pre-translate action'
							}
						]
					},
					{
						name: '_externalMode',
						displayName: 'External mode',
						values: [
							{
								displayName: 'Mode',
								name: 'mode',
								type: 'options',
								default: 'external',
								description: undefined,
								required: true,
								options: [
									{
										name: 'external',
										value: 'external'
									}
								]
							},
							{
								displayName: 'Identifier',
								name: 'identifier',
								type: 'string',
								default: '',
								description: 'Application identifier. Get via [List Applications](#operation/api.applications.installations.getMany)',
								required: true
							},
							{
								displayName: 'Key',
								name: 'key',
								type: 'string',
								default: '',
								description: 'Module key',
								required: true
							},
							{
								displayName: 'Options',
								name: 'json:options',
								type: 'json',
								default: '{}',
								description: 'Options to compile the prompt. Get from configurator'
							},
							{
								displayName: 'Retry On Qa Issues',
								name: 'retryOnQaIssues',
								type: 'boolean',
								default: false,
								description: 'Available only for pre-translate action and may be disabled by AI prompt provider'
							}
						]
					}
				]
			}
		],
		routing: {
			send: {
				type: 'body',
				value: '={{ $value }}'
			}
		}
	},
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [
					'ai'
				],
				operation: [
					'api.users.ai.providers.patch'
				]
			}
		},
		options: [
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'AI provider name',
				placeholder: 'OpenAI'
			},
			{
				displayName: 'Type',
				name: 'type',
				type: 'options',
				default: '',
				description: 'AI provider type',
				options: [
					{
						name: '-',
						value: ''
					},
					{
						name: 'open_ai',
						value: 'open_ai'
					},
					{
						name: 'azure_open_ai',
						value: 'azure_open_ai'
					},
					{
						name: 'google_gemini',
						value: 'google_gemini'
					},
					{
						name: 'google_gemini_ai_studio',
						value: 'google_gemini_ai_studio'
					},
					{
						name: 'mistral_ai',
						value: 'mistral_ai'
					},
					{
						name: 'anthropic',
						value: 'anthropic'
					},
					{
						name: 'x_ai',
						value: 'x_ai'
					},
					{
						name: 'watsonx',
						value: 'watsonx'
					},
					{
						name: 'deepseek',
						value: 'deepseek'
					},
					{
						name: 'microsoft_foundry',
						value: 'microsoft_foundry'
					},
					{
						name: 'custom_ai',
						value: 'custom_ai'
					}
				]
			},
			{
				displayName: 'Credentials',
				name: 'credentials',
				description: 'User’s own AI provider credentials.\n\n__Note__: Use only if `useSystemCredentials` is set to false.',
				default: {},
				type: 'fixedCollection',
				options: [
					{
						name: '_openAi',
						displayName: 'OpenAI',
						values: [
							{
								displayName: 'Api Key',
								name: 'apiKey',
								type: 'string',
								default: '',
								required: true,
								typeOptions: {
									password: true
								}
							},
							{
								displayName: 'Base Url',
								name: 'baseUrl',
								type: 'string',
								default: '',
								description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
							},
							{
								displayName: 'Headers',
								name: 'json:headers',
								type: 'json',
								default: '{}',
								description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
							},
							{
								displayName: 'Send Custom Headers Only',
								name: 'sendCustomHeadersOnly',
								type: 'boolean',
								default: false,
								description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
							}
						]
					},
					{
						name: '_azureOpenAi',
						displayName: 'Azure OpenAI',
						values: [
							{
								displayName: 'Resource Name',
								name: 'resourceName',
								type: 'string',
								default: '',
								required: true
							},
							{
								displayName: 'Api Key',
								name: 'apiKey',
								type: 'string',
								default: '',
								required: true,
								typeOptions: {
									password: true
								}
							},
							{
								displayName: 'Deployment Name',
								name: 'deploymentName',
								type: 'string',
								default: '',
								required: true
							},
							{
								displayName: 'Api Version',
								name: 'apiVersion',
								type: 'string',
								default: '',
								required: true
							},
							{
								displayName: 'Base Url',
								name: 'baseUrl',
								type: 'string',
								default: '',
								description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
							},
							{
								displayName: 'Headers',
								name: 'json:headers',
								type: 'json',
								default: '{}',
								description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
							},
							{
								displayName: 'Send Custom Headers Only',
								name: 'sendCustomHeadersOnly',
								type: 'boolean',
								default: false,
								description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`api-key`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
							}
						]
					},
					{
						name: '_googleGeminiVertexAi',
						displayName: 'Google Gemini (Vertex AI)',
						values: [
							{
								displayName: 'Project',
								name: 'project',
								type: 'string',
								default: '',
								required: true
							},
							{
								displayName: 'Region',
								name: 'region',
								type: 'string',
								default: '',
								required: true
							},
							{
								displayName: 'Service Account Key',
								name: 'json:serviceAccountKey',
								type: 'json',
								default: '{}',
								description: 'Service account key. Required if `workloadIdentityFederationAudience` is not provided.'
							},
							{
								displayName: 'Workload Identity Federation Audience',
								name: 'workloadIdentityFederationAudience',
								type: 'string',
								default: '',
								description: 'Workload Identity Federation audience. Required if `serviceAccountKey` is not provided.'
							},
							{
								displayName: 'Service Account Email',
								name: 'serviceAccountEmail',
								type: 'string',
								default: '',
								description: 'Optional service account email to impersonate when using Workload Identity Federation.'
							},
							{
								displayName: 'Base Url',
								name: 'baseUrl',
								type: 'string',
								default: '',
								description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
							},
							{
								displayName: 'Headers',
								name: 'json:headers',
								type: 'json',
								default: '{}',
								description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
							},
							{
								displayName: 'Send Custom Headers Only',
								name: 'sendCustomHeadersOnly',
								type: 'boolean',
								default: false,
								description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header. Can\'t be used with `workloadIdentityFederationAudience`'
							}
						]
					},
					{
						name: '_googleGeminiAiStudio',
						displayName: 'Google Gemini (AI Studio)',
						values: [
							{
								displayName: 'Api Key',
								name: 'apiKey',
								type: 'string',
								default: '',
								description: 'API key from Google AI Studio',
								required: true,
								typeOptions: {
									password: true
								}
							},
							{
								displayName: 'Base Url',
								name: 'baseUrl',
								type: 'string',
								default: '',
								description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
							},
							{
								displayName: 'Headers',
								name: 'json:headers',
								type: 'json',
								default: '{}',
								description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
							},
							{
								displayName: 'Send Custom Headers Only',
								name: 'sendCustomHeadersOnly',
								type: 'boolean',
								default: false,
								description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`x-goog-api-key`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
							}
						]
					},
					{
						name: '_mistralAi',
						displayName: 'Mistral AI',
						values: [
							{
								displayName: 'Api Key',
								name: 'apiKey',
								type: 'string',
								default: '',
								required: true,
								typeOptions: {
									password: true
								}
							},
							{
								displayName: 'Base Url',
								name: 'baseUrl',
								type: 'string',
								default: '',
								description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
							},
							{
								displayName: 'Headers',
								name: 'json:headers',
								type: 'json',
								default: '{}',
								description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
							},
							{
								displayName: 'Send Custom Headers Only',
								name: 'sendCustomHeadersOnly',
								type: 'boolean',
								default: false,
								description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`, `Accept`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
							}
						]
					},
					{
						name: '_anthropic',
						displayName: 'Anthropic',
						values: [
							{
								displayName: 'Api Key',
								name: 'apiKey',
								type: 'string',
								default: '',
								required: true,
								typeOptions: {
									password: true
								}
							},
							{
								displayName: 'Base Url',
								name: 'baseUrl',
								type: 'string',
								default: '',
								description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
							},
							{
								displayName: 'Headers',
								name: 'json:headers',
								type: 'json',
								default: '{}',
								description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
							},
							{
								displayName: 'Send Custom Headers Only',
								name: 'sendCustomHeadersOnly',
								type: 'boolean',
								default: false,
								description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`x-api-key`, `anthropic-version`, `accept`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
							}
						]
					},
					{
						name: '_xAi',
						displayName: 'xAi',
						values: [
							{
								displayName: 'Api Key',
								name: 'apiKey',
								type: 'string',
								default: '',
								required: true,
								typeOptions: {
									password: true
								}
							},
							{
								displayName: 'Base Url',
								name: 'baseUrl',
								type: 'string',
								default: '',
								description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
							},
							{
								displayName: 'Headers',
								name: 'json:headers',
								type: 'json',
								default: '{}',
								description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
							},
							{
								displayName: 'Send Custom Headers Only',
								name: 'sendCustomHeadersOnly',
								type: 'boolean',
								default: false,
								description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
							}
						]
					},
					{
						name: '_ibmWatsonx',
						displayName: 'IBM Watsonx',
						values: [
							{
								displayName: 'Api Key',
								name: 'apiKey',
								type: 'string',
								default: '',
								required: true,
								typeOptions: {
									password: true
								}
							},
							{
								displayName: 'Project Id',
								name: 'projectId',
								type: 'string',
								default: '',
								required: true
							},
							{
								displayName: 'Region',
								name: 'region',
								type: 'string',
								default: '',
								required: true
							},
							{
								displayName: 'Base Url',
								name: 'baseUrl',
								type: 'string',
								default: '',
								description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
							},
							{
								displayName: 'Headers',
								name: 'json:headers',
								type: 'json',
								default: '{}',
								description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
							},
							{
								displayName: 'Send Custom Headers Only',
								name: 'sendCustomHeadersOnly',
								type: 'boolean',
								default: false,
								description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
							}
						]
					},
					{
						name: '_deepSeek',
						displayName: 'DeepSeek',
						values: [
							{
								displayName: 'Api Key',
								name: 'apiKey',
								type: 'string',
								default: '',
								required: true,
								typeOptions: {
									password: true
								}
							},
							{
								displayName: 'Base Url',
								name: 'baseUrl',
								type: 'string',
								default: '',
								description: 'Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway)'
							},
							{
								displayName: 'Headers',
								name: 'json:headers',
								type: 'json',
								default: '{}',
								description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
							},
							{
								displayName: 'Send Custom Headers Only',
								name: 'sendCustomHeadersOnly',
								type: 'boolean',
								default: false,
								description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
							}
						]
					},
					{
						name: '_microsoftFoundry',
						displayName: 'Microsoft Foundry',
						values: [
							{
								displayName: 'Deployments',
								name: 'deployments',
								type: 'fixedCollection',
								typeOptions: {
									multipleValues: true
								},
								default: {},
								description: 'Deployed models of the Foundry project. Each entry is self-contained — copy its Target URI and API key from the deployment details page in the Foundry portal (deployments of one project may live on different connected Azure resources)',
								placeholder: 'Add Item',
								options: [
									{
										name: 'items',
										displayName: 'Item',
										values: [
											{
												displayName: 'Deployment Name',
												name: 'deploymentName',
												type: 'string',
												default: '',
												description: 'Deployment name (used as the model id)',
												required: true
											},
											{
												displayName: 'Target Uri',
												name: 'targetUri',
												type: 'string',
												default: '',
												description: 'Deployment Target URI (its path encodes the API the deployment is served by, e.g. /anthropic/v1/messages or /openai/v1/chat/completions)',
												required: true
											},
											{
												displayName: 'Api Key',
												name: 'apiKey',
												type: 'string',
												default: '',
												description: 'API key of the Azure resource hosting the deployment',
												required: true,
												typeOptions: {
													password: true
												}
											}
										]
									}
								],
								required: true
							},
							{
								displayName: 'Headers',
								name: 'json:headers',
								type: 'json',
								default: '{}',
								description: 'Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can\'t be overridden unless `sendCustomHeadersOnly` is `true`.'
							},
							{
								displayName: 'Send Custom Headers Only',
								name: 'sendCustomHeadersOnly',
								type: 'boolean',
								default: false,
								description: 'If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`api-key` on the OpenAI route, `x-api-key`, `anthropic-version` and `accept` on the Anthropic route) are skipped, so the request must carry everything the endpoint requires. Default is `false`.\n\n__Note:__ Can only be set to `true` when `headers` contains at least one header'
							}
						]
					},
					{
						name: '_customAi',
						displayName: 'Custom AI',
						values: [
							{
								displayName: 'Identifier',
								name: 'identifier',
								type: 'string',
								default: '',
								description: 'Crowdin App identifier',
								required: true
							},
							{
								displayName: 'Key',
								name: 'key',
								type: 'string',
								default: '',
								description: 'AI Provider module key',
								required: true
							}
						]
					}
				]
			},
			{
				displayName: 'Is Enabled',
				name: 'isEnabled',
				type: 'boolean',
				default: true,
				description: 'Defines whether to AI provider is enabled.'
			},
			{
				displayName: 'Use System Credentials',
				name: 'useSystemCredentials',
				type: 'boolean',
				default: false,
				description: 'Enables the paid service AI provider via Crowdin.\n\n__Note__: Set to true if `credentials` is not provided. Not supported for `custom_ai`, `x_ai`, `watsonx`, `deepseek`, `microsoft_foundry` and `google_gemini_ai_studio` types.'
			}
		],
		routing: {
			send: {
				type: 'body',
				value: '={{ $value }}'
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
					'ai'
				],
				operation: [
					'api.ai.prompts.snippets.getMany'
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
					'ai'
				],
				operation: [
					'api.ai.prompts.getMany'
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
					'ai'
				],
				operation: [
					'api.ai.providers.getMany'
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
					'ai'
				],
				operation: [
					'api.ai.providers.supported-models.crowdin.getMany'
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
					'ai'
				],
				operation: [
					'api.ai.requestLogs.getMany'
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
					'ai'
				],
				operation: [
					'api.ai.usage.members.getMany'
				]
			}
		}
	}
];
