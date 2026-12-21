// Auto-generated - do not edit manually

import type { INodeProperties } from 'n8n-workflow';
import { transformToJsonPatch, normalizeRootBody } from '../../../utils/preSend';

export const referencesProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: [
					'references'
				]
			}
		},
		options: [
			{
				name: 'List References',
				value: 'api.projects.references.getMany',
				action: 'List References',
				description: '**Required scopes:** `project.source.file` (Read only).\n\nReturns the references of the project: uploaded files and web links that give translators context for the strings of the files, directories, and branches they are attached to. Every reference of the project is returned by default, sorted by ID.',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/references'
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
				name: 'Add Reference',
				value: 'api.projects.references.post',
				action: 'Add Reference',
				description: '**Required scopes:** `project.source.file` (Read and Write).\n\nAdds a file uploaded to the storage or a web link to the references of the project and attaches it to the files, directories, or branches given in the request body. A reference attached to nothing stays in the project, to be attached later via [Edit Reference](#operation/api.projects.references.patch).\n\n__Note:__ Nothing is added when one of the files, directories, or branches already holds 20 references',
				routing: {
					request: {
						method: 'POST',
						url: '=/projects/{{$parameter["projectId"]}}/references'
					}
				}
			},
			{
				name: 'Get Reference',
				value: 'api.projects.references.get',
				action: 'Get Reference',
				description: '**Required scopes:** `project.source.file` (Read only).\n\nReturns a reference of the project with the files, directories, and branches it is attached to.',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/references/{{$parameter["referenceId"]}}'
					}
				}
			},
			{
				name: 'Delete Reference',
				value: 'api.projects.references.delete',
				action: 'Delete Reference',
				description: '**Required scopes:** `project.source.file` (Read and Write).\n\nDeletes a reference from the project and from every file, directory, and branch it is attached to.',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/projects/{{$parameter["projectId"]}}/references/{{$parameter["referenceId"]}}'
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
				name: 'Edit Reference',
				value: 'api.projects.references.patch',
				action: 'Edit Reference',
				description: '**Required scopes:** `project.source.file` (Read and Write).\n\nRenames a reference, changes its languages or the address of a link, or changes where it is attached. A `replace` of a list of IDs attaches the reference to the new files, directories, or branches and detaches it from the ones left out, in one step. Only the fields a `replace` names are checked and changed: the other lists of IDs and the languages stay as they are. A file reference keeps the extension of its uploaded file.\n\n__Note:__ Nothing is changed when one of the new files, directories, or branches already holds 20 references',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/projects/{{$parameter["projectId"]}}/references/{{$parameter["referenceId"]}}'
					},
					send: {
						preSend: [
							transformToJsonPatch
						]
					}
				}
			},
			{
				name: 'Download Reference',
				value: 'api.projects.references.download.get',
				action: 'Download Reference',
				description: '**Required scopes:** `project.source.file` (Read only).\n\nReturns a link to download the file of a reference as it was uploaded. The link expires in an hour.\n\n__Note:__ A link reference has no file to download',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/references/{{$parameter["referenceId"]}}/download'
					}
				}
			}
		],
		default: 'api.projects.references.getMany'
	},
	{
		displayName: 'GET /projects/{projectId}/references',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.getMany'
				]
			}
		}
	},
	{
		displayName: 'POST /projects/{projectId}/references',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.post'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/references/{referenceId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.get'
				]
			}
		}
	},
	{
		displayName: 'DELETE /projects/{projectId}/references/{referenceId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.delete'
				]
			}
		}
	},
	{
		displayName: 'PATCH /projects/{projectId}/references/{referenceId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.patch'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/references/{referenceId}/download',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.download.get'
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
					'references'
				],
				operation: [
					'api.projects.references.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'File Id',
		name: 'fileId',
		description: 'Filter results to the references attached to this file directly, not through a directory or branch it is in. Get via [List Files](#operation/api.projects.files.getMany)\n\n__Note:__ Can\'t be used with `directoryId` or `branchId` in the same request',
		default: '',
		type: 'options',
		routing: {
			send: {
				type: 'query',
				property: 'fileId',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjectFiles',
			loadOptionsDependsOn: [
				'projectId'
			]
		}
	},
	{
		displayName: 'Directory Id',
		name: 'directoryId',
		description: 'Filter results to the references attached to this directory directly, not through a directory or branch it is in. Get via [List Directories](#operation/api.projects.directories.getMany)\n\n__Note:__ Can\'t be used with `fileId` or `branchId` in the same request',
		default: '',
		type: 'options',
		routing: {
			send: {
				type: 'query',
				property: 'directoryId',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjectDirectories',
			loadOptionsDependsOn: [
				'projectId'
			]
		}
	},
	{
		displayName: 'Branch Id',
		name: 'branchId',
		description: 'Filter results to the references attached to this branch directly. Get via [List Branches](#operation/api.projects.branches.getMany)\n\n__Note:__ Can\'t be used with `fileId` or `directoryId` in the same request',
		default: '',
		type: 'options',
		routing: {
			send: {
				type: 'query',
				property: 'branchId',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getBranches',
			loadOptionsDependsOn: [
				'projectId'
			]
		}
	},
	{
		displayName: 'Order By',
		name: 'orderBy',
		description: 'Read more about [sorting rules](#section/Introduction/Sorting). Default is `id`',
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
					'references'
				],
				operation: [
					'api.projects.references.getMany'
				]
			}
		},
		placeholder: 'createdAt desc,name'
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
					'references'
				],
				operation: [
					'api.projects.references.getMany'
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
					'references'
				],
				operation: [
					'api.projects.references.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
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
					'references'
				],
				operation: [
					'api.projects.references.post'
				]
			}
		},
		options: [
			{
				displayName: 'File',
				name: '_file',
				values: [
					{
						displayName: 'Language Ids',
						name: 'languageIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getLanguagesMulti'
						},
						default: [],
						description: 'Codes of the project target languages the reference is for. Get via [Project Target Languages](#operation/api.projects.get). Empty or not set for every language'
					},
					{
						displayName: 'File Ids',
						name: 'fileIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getProjectFilesMulti',
							loadOptionsDependsOn: [
								'projectId'
							]
						},
						default: [],
						description: 'IDs of the files to attach the reference to. Get via [List Files](#operation/api.projects.files.getMany). Not set for none. Up to 1000 IDs\n\n__Note:__ A file, directory, or branch holds up to 20 references'
					},
					{
						displayName: 'Directory Ids',
						name: 'directoryIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getProjectDirectoriesMulti',
							loadOptionsDependsOn: [
								'projectId'
							]
						},
						default: [],
						description: 'IDs of the directories to attach the reference to; their files and nested directories show it as well. Get via [List Directories](#operation/api.projects.directories.getMany). Not set for none. Up to 1000 IDs\n\n__Note:__ A file, directory, or branch holds up to 20 references'
					},
					{
						displayName: 'Branch Ids',
						name: 'branchIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getBranchesMulti',
							loadOptionsDependsOn: [
								'projectId'
							]
						},
						default: [],
						description: 'IDs of the branches to attach the reference to; their files and directories show it as well. Get via [List Branches](#operation/api.projects.branches.getMany). Not set for none. Up to 1000 IDs\n\n__Note:__ A file, directory, or branch holds up to 20 references'
					},
					{
						displayName: 'Storage Id',
						name: 'storageId',
						type: 'options',
						default: '',
						description: 'ID of the uploaded file. Get via [Add Storage](#operation/api.storages.post)',
						required: true,
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					},
					{
						displayName: 'Name',
						name: 'name',
						type: 'string',
						default: '',
						description: 'Reference name, up to 255 characters. The extension of the uploaded file is added when the name has another one. Default is the name of the uploaded file',
						placeholder: 'Checkout tone of voice'
					}
				]
			},
			{
				displayName: 'Link',
				name: '_link',
				values: [
					{
						displayName: 'Language Ids',
						name: 'languageIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getLanguagesMulti'
						},
						default: [],
						description: 'Codes of the project target languages the reference is for. Get via [Project Target Languages](#operation/api.projects.get). Empty or not set for every language'
					},
					{
						displayName: 'File Ids',
						name: 'fileIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getProjectFilesMulti',
							loadOptionsDependsOn: [
								'projectId'
							]
						},
						default: [],
						description: 'IDs of the files to attach the reference to. Get via [List Files](#operation/api.projects.files.getMany). Not set for none. Up to 1000 IDs\n\n__Note:__ A file, directory, or branch holds up to 20 references'
					},
					{
						displayName: 'Directory Ids',
						name: 'directoryIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getProjectDirectoriesMulti',
							loadOptionsDependsOn: [
								'projectId'
							]
						},
						default: [],
						description: 'IDs of the directories to attach the reference to; their files and nested directories show it as well. Get via [List Directories](#operation/api.projects.directories.getMany). Not set for none. Up to 1000 IDs\n\n__Note:__ A file, directory, or branch holds up to 20 references'
					},
					{
						displayName: 'Branch Ids',
						name: 'branchIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getBranchesMulti',
							loadOptionsDependsOn: [
								'projectId'
							]
						},
						default: [],
						description: 'IDs of the branches to attach the reference to; their files and directories show it as well. Get via [List Branches](#operation/api.projects.branches.getMany). Not set for none. Up to 1000 IDs\n\n__Note:__ A file, directory, or branch holds up to 20 references'
					},
					{
						displayName: 'Url',
						name: 'url',
						type: 'string',
						default: '',
						description: 'Address of the page, an `http` or `https` link of up to 1000 characters',
						required: true,
						placeholder: 'https://example.com/brand-voice'
					},
					{
						displayName: 'Name',
						name: 'name',
						type: 'string',
						default: '',
						description: 'Reference name, up to 255 characters',
						required: true,
						placeholder: 'Brand voice'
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
		displayName: 'Project Id',
		name: 'projectId',
		required: true,
		description: 'Project Identifier. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Reference Id',
		name: 'referenceId',
		required: true,
		description: 'ID of the reference. Get via [List References](#operation/api.projects.references.getMany)',
		default: undefined,
		type: 'number',
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.get'
				]
			}
		},
		placeholder: '12'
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
					'references'
				],
				operation: [
					'api.projects.references.delete'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Reference Id',
		name: 'referenceId',
		required: true,
		description: 'ID of the reference. Get via [List References](#operation/api.projects.references.getMany)',
		default: undefined,
		type: 'number',
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.delete'
				]
			}
		},
		placeholder: '12'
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
					'references'
				],
				operation: [
					'api.projects.references.patch'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Reference Id',
		name: 'referenceId',
		required: true,
		description: 'ID of the reference. Get via [List References](#operation/api.projects.references.getMany)',
		default: undefined,
		type: 'number',
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.patch'
				]
			}
		},
		placeholder: '12'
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
					'references'
				],
				operation: [
					'api.projects.references.download.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Reference Id',
		name: 'referenceId',
		required: true,
		description: 'ID of the reference. Get via [List References](#operation/api.projects.references.getMany)',
		default: undefined,
		type: 'number',
		displayOptions: {
			show: {
				resource: [
					'references'
				],
				operation: [
					'api.projects.references.download.get'
				]
			}
		},
		placeholder: '12'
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
					'references'
				],
				operation: [
					'api.projects.references.patch'
				]
			}
		},
		options: [
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Name of the reference; for a file it ends with the extension of the uploaded file',
				placeholder: 'Brand voice'
			},
			{
				displayName: 'Url',
				name: 'url',
				type: 'string',
				default: '',
				description: 'Address of the web page. `null` for a file; get its download link via [Download Reference](#operation/api.projects.references.download.get)',
				placeholder: 'https://example.com/brand-voice'
			},
			{
				displayName: 'Language Ids',
				name: 'languageIds',
				type: 'multiOptions',
				default: [],
				description: 'Codes of the target languages the reference is shown for. Empty when it is shown for every language\n\n__Note:__ A language deleted since the reference was limited to it is left out of the list, while the reference stays limited to it. A reference limited only to deleted languages answers an empty list and is shown for none',
				typeOptions: {
					loadOptionsMethod: 'getLanguagesMulti'
				}
			},
			{
				displayName: 'File Ids',
				name: 'fileIds',
				type: 'multiOptions',
				default: [],
				description: 'IDs of the files the reference is attached to directly. Get via [List Files](#operation/api.projects.files.getMany)',
				typeOptions: {
					loadOptionsMethod: 'getProjectFilesMulti',
					loadOptionsDependsOn: [
						'projectId'
					]
				}
			},
			{
				displayName: 'Directory Ids',
				name: 'directoryIds',
				type: 'multiOptions',
				default: [],
				description: 'IDs of the directories the reference is attached to directly. Get via [List Directories](#operation/api.projects.directories.getMany)',
				typeOptions: {
					loadOptionsMethod: 'getProjectDirectoriesMulti',
					loadOptionsDependsOn: [
						'projectId'
					]
				}
			},
			{
				displayName: 'Branch Ids',
				name: 'branchIds',
				type: 'multiOptions',
				default: [],
				description: 'IDs of the branches the reference is attached to directly. Get via [List Branches](#operation/api.projects.branches.getMany)',
				typeOptions: {
					loadOptionsMethod: 'getBranchesMulti',
					loadOptionsDependsOn: [
						'projectId'
					]
				}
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
					'references'
				],
				operation: [
					'api.projects.references.getMany'
				]
			}
		}
	}
];
