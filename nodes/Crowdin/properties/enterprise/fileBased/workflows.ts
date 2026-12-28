// Auto-generated - do not edit manually

import type { INodeProperties } from 'n8n-workflow';

export const workflowsProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: [
					'workflows'
				]
			}
		},
		options: [
			{
				name: 'Get Project Workflow',
				value: 'api.projects.workflow.get',
				action: 'Get Project Workflow',
				description: '**Required scopes:** `project` (Read only).\n\nReturns the whole workflow of the project: every step with its configuration, the connections between the steps and the issues found in the workflow.\n\nSteps are ordered so that each step comes after the steps that lead to it from `Start`. Among steps that are ready at the same time, the one with the lower ID comes first. Steps in a cycle or after one and steps that cannot be reached from `Start` are placed by ID just before `End`, and `End` is always last. The order is given for convenience: `connections` is the source of truth for the sequence.\n\nTo follow a language through the workflow, start at `Start` and follow `connections` (`from` to `to`). A step handles the language when its code is in the step `languages`. Steps without target languages (`Start`, `SourceTextReview` and `SwitchLanguage`) have empty `languages` and pass on every language that reaches them. `SwitchLanguage` changes the source language for the steps after it from its `sourceLanguageId` to its `config.toLanguageId`. The `languages` of `End` are the languages of the steps connected directly to it: a step without target languages connected to `End`, such as `SwitchLanguage`, adds none. For example, a language `uk` goes from `Start` through a `Translate` step with `languages` of `uk` and `it`, and a `Proofread` step with `languages` of `it` is skipped for it.\n\nOnly `Translate`, `Proofread` and `Crowdsource` have a `config.conditionOfDone`: on the other steps the condition is fixed by the step type. The `sourceLanguageId`, `inputs` and `outputs` fields are read-only.\n\n__Note:__ Available to organization admins, project owners, group owners, group managers with access to workflows, and project managers, except managers with limited access to the project.',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/workflow'
					}
				}
			},
			{
				name: 'List Workflow Steps',
				value: 'api.projects.workflow-steps.getMany',
				action: 'List Workflow Steps',
				description: '**Required scopes:** `project` (Read only).\n\nReturns the steps of the project workflow, without the `Start`, `End` and `SwitchLanguage` steps. The connections between the steps are not part of this list: get every step together with the connections via [Get Project Workflow](#operation/api.projects.workflow.get), or the connections of one step via [Get Workflow Step](#operation/api.projects.workflow-steps.get).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/workflow-steps'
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
				name: 'Get Workflow Step',
				value: 'api.projects.workflow-steps.get',
				action: 'Get Workflow Step',
				description: '**Required scopes:** `project` (Read only).\n\nReturns a step of the project workflow. `Start`, `End` and `SwitchLanguage` steps are not returned here: get them via [Get Project Workflow](#operation/api.projects.workflow.get).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/workflow-steps/{{$parameter["stepId"]}}'
					}
				}
			},
			{
				name: 'List Strings on the Workflow Step',
				value: 'api.projects.workflow-steps.strings.getMany',
				action: 'List Strings on the Workflow Step',
				description: '**Required scopes:** `project` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/workflow-steps/{{$parameter["stepId"]}}/strings'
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
				name: 'List Workflow Templates',
				value: 'api.workflow-templates.getMany',
				action: 'List Workflow Templates',
				description: '**Required scopes:** `group` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/workflow-templates'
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
				name: 'Get Workflow Template',
				value: 'api.workflow-templates.get',
				action: 'Get Workflow Template',
				description: '**Required scopes:** `group` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/workflow-templates/{{$parameter["templateId"]}}'
					}
				}
			}
		],
		default: 'api.projects.workflow.get'
	},
	{
		displayName: 'GET /projects/{projectId}/workflow',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.projects.workflow.get'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/workflow-steps',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.getMany'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/workflow-steps/{stepId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.get'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/workflow-steps/{stepId}/strings',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.strings.getMany'
				]
			}
		}
	},
	{
		displayName: 'GET /workflow-templates',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.workflow-templates.getMany'
				]
			}
		}
	},
	{
		displayName: 'GET /workflow-templates/{templateId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.workflow-templates.get'
				]
			}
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
					'workflows'
				],
				operation: [
					'api.projects.workflow.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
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
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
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
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.getMany'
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
		displayName: 'Project Id',
		name: 'projectId',
		required: true,
		description: 'Project Identifier. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Step Id',
		name: 'stepId',
		required: true,
		description: 'Workflow Step Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjectWorkflowSteps',
			loadOptionsDependsOn: [
				'projectId'
			]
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
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.strings.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Step Id',
		name: 'stepId',
		required: true,
		description: 'Workflow Step Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.strings.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjectWorkflowSteps',
			loadOptionsDependsOn: [
				'projectId'
			]
		}
	},
	{
		displayName: 'Language Ids',
		name: 'languageIds',
		description: 'Filter progress by Language Identifiers. Get via [List Supported Languages](#operation/api.languages.getMany)',
		default: [],
		type: 'multiOptions',
		routing: {
			send: {
				type: 'query',
				property: 'languageIds',
				value: '={{ $value.length ? $value.join(\',\') : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.strings.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getLanguagesMulti'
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
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.strings.getMany'
				]
			}
		},
		placeholder: 'createdAt desc,text,identifier'
	},
	{
		displayName: 'Status',
		name: 'status',
		description: 'String status on the workflow step',
		default: '',
		type: 'options',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'todo',
				value: 'todo'
			},
			{
				name: 'done',
				value: 'done'
			},
			{
				name: 'pending',
				value: 'pending'
			},
			{
				name: 'incomplete',
				value: 'incomplete'
			},
			{
				name: 'need_review',
				value: 'need_review'
			}
		],
		routing: {
			send: {
				type: 'query',
				property: 'status',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.strings.getMany'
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
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.strings.getMany'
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
		displayName: 'Group Id',
		name: 'groupId',
		description: 'Group Identifier. Get via [List Groups](#operation/api.groups.getMany)\n\n __Note__: Set 0 to see items of root group',
		default: '',
		type: 'options',
		routing: {
			send: {
				type: 'query',
				property: 'groupId',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.workflow-templates.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getGroups'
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
					'workflows'
				],
				operation: [
					'api.workflow-templates.getMany'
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
		displayName: 'Template Id',
		name: 'templateId',
		required: true,
		description: 'Workflow Template Identifier. Get via [List Workflow Templates](#operation/api.workflow-templates.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'workflows'
				],
				operation: [
					'api.workflow-templates.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getWorkflowTemplates'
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
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.getMany'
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
					'workflows'
				],
				operation: [
					'api.projects.workflow-steps.strings.getMany'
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
					'workflows'
				],
				operation: [
					'api.workflow-templates.getMany'
				]
			}
		}
	}
];
