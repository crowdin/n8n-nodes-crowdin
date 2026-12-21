// Auto-generated - do not edit manually

import type { INodeProperties } from 'n8n-workflow';
import { transformToJsonPatch, normalizeRootBody, normalizeFieldBody } from '../../../utils/preSend';

export const sourceFilesProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				]
			}
		},
		options: [
			{
				name: 'List Asset References',
				value: 'api.projects.files.references.getMany',
				action: 'List Asset References',
				description: '**Required scopes:** `project.source.file` (Read only).\n\nList all reference files for an asset',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}/references'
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
				name: 'Add Asset Reference',
				value: 'api.projects.files.references.post',
				action: 'Add Asset Reference',
				description: '**Required scopes:** `project.source.file` (Read and Write).\n\nUpload a reference file for an asset',
				routing: {
					request: {
						method: 'POST',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}/references'
					}
				}
			},
			{
				name: 'Get Asset Reference',
				value: 'api.projects.files.references.get',
				action: 'Get Asset Reference',
				description: '**Required scopes:** `project.source.file` (Read only).\n\nGet information about a specific asset reference',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}/references/{{$parameter["referenceId"]}}'
					}
				}
			},
			{
				name: 'Delete Asset Reference',
				value: 'api.projects.files.references.delete',
				action: 'Delete Asset Reference',
				description: '**Required scopes:** `project.source.file` (Read and Write).\n\nDelete a reference file for an asset',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}/references/{{$parameter["referenceId"]}}'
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
				name: 'List Branches',
				value: 'api.projects.branches.getMany',
				action: 'List Branches',
				description: '**Required scopes:** `project.source.file` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/branches'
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
				name: 'Add Branch',
				value: 'api.projects.branches.post',
				action: 'Add Branch',
				description: '**Required scopes:** `project.source.file` (Read and Write).',
				routing: {
					request: {
						method: 'POST',
						url: '=/projects/{{$parameter["projectId"]}}/branches'
					}
				}
			},
			{
				name: 'Get Branch',
				value: 'api.projects.branches.get',
				action: 'Get Branch',
				description: '**Required scopes:** `project.source.file` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/branches/{{$parameter["branchId"]}}'
					}
				}
			},
			{
				name: 'Delete Branch',
				value: 'api.projects.branches.delete',
				action: 'Delete Branch',
				description: '**Required scopes:** `project.source.file` (Read and Write).',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/projects/{{$parameter["projectId"]}}/branches/{{$parameter["branchId"]}}'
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
				name: 'Edit Branch',
				value: 'api.projects.branches.patch',
				action: 'Edit Branch',
				description: '**Required scopes:** `project.source.file` (Read and Write).',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/projects/{{$parameter["projectId"]}}/branches/{{$parameter["branchId"]}}'
					},
					send: {
						preSend: [
							transformToJsonPatch
						]
					}
				}
			},
			{
				name: 'Check Delete Branch Job Status',
				value: 'api.projects.branches.jobs.get',
				action: 'Check Delete Branch Job Status',
				description: '**Required scopes:** `project.source.file` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/branches/{{$parameter["branchId"]}}/jobs/{{$parameter["jobIdentifier"]}}'
					}
				}
			},
			{
				name: 'Search Branches',
				value: 'api.branches.getMany',
				action: 'Search Branches',
				description: '**Required scopes:** `project.source.file` (Read only).\n\nSearches branches by name/title. Provide up to 50 `projectIds`, or omit them to search all projects you can access in the organization.',
				routing: {
					request: {
						method: 'GET',
						url: '=/branches'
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
				name: 'List Directories',
				value: 'api.projects.directories.getMany',
				action: 'List Directories',
				description: '**Required scopes:** `project.source.file` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/directories'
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
				name: 'Add Directory',
				value: 'api.projects.directories.post',
				action: 'Add Directory',
				description: '**Required scopes:** `project.source.file` (Read and Write).',
				routing: {
					request: {
						method: 'POST',
						url: '=/projects/{{$parameter["projectId"]}}/directories'
					}
				}
			},
			{
				name: 'Get Directory',
				value: 'api.projects.directories.get',
				action: 'Get Directory',
				description: '**Required scopes:** `project.source.file` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/directories/{{$parameter["directoryId"]}}'
					}
				}
			},
			{
				name: 'Delete Directory',
				value: 'api.projects.directories.delete',
				action: 'Delete Directory',
				description: '**Required scopes:** `project.source.file` (Read and Write).',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/projects/{{$parameter["projectId"]}}/directories/{{$parameter["directoryId"]}}'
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
				name: 'Edit Directory',
				value: 'api.projects.directories.patch',
				action: 'Edit Directory',
				description: '**Required scopes:** `project.source.file` (Read and Write).',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/projects/{{$parameter["projectId"]}}/directories/{{$parameter["directoryId"]}}'
					},
					send: {
						preSend: [
							transformToJsonPatch
						]
					}
				}
			},
			{
				name: 'Check Delete Directory Job Status',
				value: 'api.projects.directories.jobs.get',
				action: 'Check Delete Directory Job Status',
				description: '**Required scopes:** `project.source.file` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/directories/{{$parameter["directoryId"]}}/jobs/{{$parameter["jobIdentifier"]}}'
					}
				}
			},
			{
				name: 'Search Directories',
				value: 'api.directories.getMany',
				action: 'Search Directories',
				description: '**Required scopes:** `project.source.file` (Read only).\n\nSearches directories by name/title. Provide up to 50 `projectIds`, or omit them to search all projects you can access in the organization.',
				routing: {
					request: {
						method: 'GET',
						url: '=/directories'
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
				name: 'List Files',
				value: 'api.projects.files.getMany',
				action: 'List Files',
				description: '**Required scopes:** `project.source.file` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/files'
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
				name: 'Add File',
				value: 'api.projects.files.post',
				action: 'Add File',
				description: '**Required scopes:** `project.source.file` (Read and Write).\n\nAdds a file from storage to the project as a source file. For a bilingual file, such as XLIFF or PO, only the source text is imported. To add the translations it contains, use [Import Translations](#operation/api.projects.translations.enterprise.imports).\n\n__Note:__ Upload the file to storage first with [Add Storage](#operation/api.storages.post).',
				routing: {
					request: {
						method: 'POST',
						url: '=/projects/{{$parameter["projectId"]}}/files'
					}
				}
			},
			{
				name: 'Get File',
				value: 'api.projects.files.get',
				action: 'Get File',
				description: '**Required scopes:** `project.source.file` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}'
					}
				}
			},
			{
				name: 'Update or Restore File',
				value: 'api.projects.files.put',
				action: 'Update or Restore File',
				description: '**Required scopes:** `project.source.file` (Read and Write).\n\nUpdates the file with a new version from storage or restores it to one of its previous revisions. When the file is updated, translations and approvals of the changed strings are removed by default. To keep them, set `updateOption` to `keep_translations` or `keep_translations_and_approvals` (not supported for DOCX, IDML, MIF, DITA, and SVG files). For a bilingual file, such as XLIFF or PO, only the source text is updated.',
				routing: {
					request: {
						method: 'PUT',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}'
					}
				}
			},
			{
				name: 'Delete File',
				value: 'api.projects.files.delete',
				action: 'Delete File',
				description: '**Required scopes:** `project.source.file` (Read and Write).',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}'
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
				name: 'Edit File',
				value: 'api.projects.files.patch',
				action: 'Edit File',
				description: '**Required scopes:** `project.source.file` (Read and Write).',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}'
					},
					send: {
						preSend: [
							transformToJsonPatch
						]
					}
				}
			},
			{
				name: 'Check Delete File Job Status',
				value: 'api.projects.files.jobs.get',
				action: 'Check Delete File Job Status',
				description: '**Required scopes:** `project.source.file` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}/jobs/{{$parameter["jobIdentifier"]}}'
					}
				}
			},
			{
				name: 'Download File Preview',
				value: 'api.projects.files.preview.get',
				action: 'Download File Preview',
				description: '**Required scopes:** `project.source.file` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}/preview'
					}
				}
			},
			{
				name: 'Download File',
				value: 'api.projects.files.download.get',
				action: 'Download File',
				description: '**Required scopes:** `project.source.file` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}/download'
					}
				}
			},
			{
				name: 'Search Files',
				value: 'api.files.getMany',
				action: 'Search Files',
				description: '**Required scopes:** `project.source.file` (Read only).\n\nSearches source files by name/title. Provide up to 50 `projectIds`, or omit them to search all projects you can access in the organization.',
				routing: {
					request: {
						method: 'GET',
						url: '=/files'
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
				name: 'List File Revisions',
				value: 'api.projects.files.revisions.getMany',
				action: 'List File Revisions',
				description: '**Required scopes:** `project.source.file` (Read only).\n\nReturns the revisions of a file, each with the user who created it and the number of strings and words it added, updated and deleted. Pass `userId` to get only the revisions that user created. Revisions are sorted by revision number.',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}/revisions'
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
				name: 'Get File Revision',
				value: 'api.projects.files.revisions.get',
				action: 'Get File Revision',
				description: '**Required scopes:** `project.source.file` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/files/{{$parameter["fileId"]}}/revisions/{{$parameter["revisionId"]}}'
					}
				}
			},
			{
				name: 'List Reviewed Source Files Builds',
				value: 'api.projects.strings.reviewed-builds.getMany',
				action: 'List Reviewed Source Files Builds',
				description: '**Required scopes:** `project.source.string` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/strings/reviewed-builds'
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
				name: 'Build Reviewed Source Files',
				value: 'api.projects.strings.reviewed-builds.post',
				action: 'Build Reviewed Source Files',
				description: '**Required scopes:** `project.source.string` (Read and Write).',
				routing: {
					request: {
						method: 'POST',
						url: '=/projects/{{$parameter["projectId"]}}/strings/reviewed-builds'
					}
				}
			},
			{
				name: 'Check Reviewed Source Files Build Status',
				value: 'api.projects.strings.reviewed-builds.get',
				action: 'Check Reviewed Source Files Build Status',
				description: '**Required scopes:** `project` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/strings/reviewed-builds/{{$parameter["buildId"]}}'
					}
				}
			},
			{
				name: 'Download Reviewed Source Files',
				value: 'api.projects.strings.reviewed-builds.download.download',
				action: 'Download Reviewed Source Files',
				description: '**Required scopes:** `project` (Read only).',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter["projectId"]}}/strings/reviewed-builds/{{$parameter["buildId"]}}/download'
					}
				}
			}
		],
		default: 'api.projects.files.references.getMany'
	},
	{
		displayName: 'GET /projects/{projectId}/files/{fileId}/references',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.getMany'
				]
			}
		}
	},
	{
		displayName: 'POST /projects/{projectId}/files/{fileId}/references',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.post'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/files/{fileId}/references/{referenceId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.get'
				]
			}
		}
	},
	{
		displayName: 'DELETE /projects/{projectId}/files/{fileId}/references/{referenceId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.delete'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/branches',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.getMany'
				]
			}
		}
	},
	{
		displayName: 'POST /projects/{projectId}/branches',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.post'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/branches/{branchId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.get'
				]
			}
		}
	},
	{
		displayName: 'DELETE /projects/{projectId}/branches/{branchId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.delete'
				]
			}
		}
	},
	{
		displayName: 'PATCH /projects/{projectId}/branches/{branchId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.patch'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/branches/{branchId}/jobs/{jobIdentifier}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.jobs.get'
				]
			}
		}
	},
	{
		displayName: 'GET /branches',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.branches.getMany'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/directories',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.getMany'
				]
			}
		}
	},
	{
		displayName: 'POST /projects/{projectId}/directories',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.post'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/directories/{directoryId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.get'
				]
			}
		}
	},
	{
		displayName: 'DELETE /projects/{projectId}/directories/{directoryId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.delete'
				]
			}
		}
	},
	{
		displayName: 'PATCH /projects/{projectId}/directories/{directoryId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.patch'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/directories/{directoryId}/jobs/{jobIdentifier}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.jobs.get'
				]
			}
		}
	},
	{
		displayName: 'GET /directories',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.directories.getMany'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/files',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.getMany'
				]
			}
		}
	},
	{
		displayName: 'POST /projects/{projectId}/files',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/files/{fileId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.get'
				]
			}
		}
	},
	{
		displayName: 'PUT /projects/{projectId}/files/{fileId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.put'
				]
			}
		}
	},
	{
		displayName: 'DELETE /projects/{projectId}/files/{fileId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.delete'
				]
			}
		}
	},
	{
		displayName: 'PATCH /projects/{projectId}/files/{fileId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.patch'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/files/{fileId}/jobs/{jobIdentifier}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.jobs.get'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/files/{fileId}/preview',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.preview.get'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/files/{fileId}/download',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.download.get'
				]
			}
		}
	},
	{
		displayName: 'GET /files',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.files.getMany'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/files/{fileId}/revisions',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.revisions.getMany'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/files/{fileId}/revisions/{revisionId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.revisions.get'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/strings/reviewed-builds',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.getMany'
				]
			}
		}
	},
	{
		displayName: 'POST /projects/{projectId}/strings/reviewed-builds',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.post'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/strings/reviewed-builds/{buildId}',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.get'
				]
			}
		}
	},
	{
		displayName: 'GET /projects/{projectId}/strings/reviewed-builds/{buildId}/download',
		name: 'operation',
		type: 'notice',
		typeOptions: {
			theme: 'info'
		},
		default: '',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.download.download'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.getMany'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.post'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.post'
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
		displayName: 'Storage Id',
		required: true,
		name: 'storageId',
		type: 'options',
		default: '',
		description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany)',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getStorages'
		}
	},
	{
		displayName: 'Name',
		required: true,
		name: 'name',
		type: 'string',
		default: '',
		description: 'Reference file name',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.post'
				]
			}
		},
		placeholder: 'design_reference.png'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.get'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.get'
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
		displayName: 'Reference Id',
		name: 'referenceId',
		required: true,
		description: 'Reference Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getFileReferences',
			loadOptionsDependsOn: [
				'projectId',
				'fileId'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.delete'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.delete'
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
		displayName: 'Reference Id',
		name: 'referenceId',
		required: true,
		description: 'Reference Identifier',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.delete'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getFileReferences',
			loadOptionsDependsOn: [
				'projectId',
				'fileId'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.getMany'
				]
			}
		},
		placeholder: 'createdAt desc,name,priority'
	},
	{
		displayName: 'Name',
		name: 'name',
		description: 'Filter branch by name',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'name',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Name',
		required: true,
		name: 'name',
		type: 'string',
		default: '',
		description: 'Branch name\n\n__Note:__ Can\'t contain `\\ / : * ? " < > |` symbols',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.post'
				]
			}
		},
		placeholder: 'develop-master'
	},
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		default: '',
		description: 'Use to provide more details for translators. Title is available in UI only',
		routing: {
			send: {
				property: 'title',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.post'
				]
			}
		},
		placeholder: 'Master branch'
	},
	{
		displayName: 'Export Pattern',
		name: 'exportPattern',
		type: 'string',
		default: '',
		description: 'Branch export pattern. Defines branch name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols',
		routing: {
			send: {
				property: 'exportPattern',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.post'
				]
			}
		},
		placeholder: '%three_letters_code%'
	},
	{
		displayName: 'Priority',
		name: 'priority',
		type: 'options',
		default: '',
		description: 'Defines priority level for each branch',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'low',
				value: 'low'
			},
			{
				name: 'normal',
				value: 'normal'
			},
			{
				name: 'high',
				value: 'high'
			}
		],
		routing: {
			send: {
				property: 'priority',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.post'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Branch Id',
		name: 'branchId',
		required: true,
		description: 'Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.get'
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
		displayName: 'Project Id',
		name: 'projectId',
		required: true,
		description: 'Project Identifier. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.delete'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Branch Id',
		name: 'branchId',
		required: true,
		description: 'Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.delete'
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
		displayName: 'Prefer',
		name: 'Prefer',
		description: '**[Recommended]** Set to `respond-async` (RFC 7240) to delete asynchronously. The endpoint then returns 202 with a delete operation to poll.',
		default: '',
		type: 'string',
		routing: {
			request: {
				headers: {
					Prefer: '={{ $value }}'
				}
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.delete'
				]
			}
		},
		placeholder: 'respond-async'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.patch'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Branch Id',
		name: 'branchId',
		required: true,
		description: 'Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.patch'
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
		displayName: 'Project Id',
		name: 'projectId',
		required: true,
		description: 'Project Identifier. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.jobs.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Branch Id',
		name: 'branchId',
		required: true,
		description: 'Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.jobs.get'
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
		displayName: 'Job Identifier',
		name: 'jobIdentifier',
		required: true,
		description: 'Delete operation identifier (UUID). Returned by the async DELETE (Prefer: respond-async).',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.jobs.get'
				]
			}
		}
	},
	{
		displayName: 'Filter',
		name: 'filter',
		required: true,
		description: 'Search branches by `name` or `title`',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'filter',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.branches.getMany'
				]
			}
		}
	},
	{
		displayName: 'Project Ids',
		name: 'projectIds',
		description: 'Project identifiers to search across. Get via [List Projects](#operation/api.projects.getMany). It can be one project or a list of comma-separated ones (max 50). Optional — omit to search all projects you can access in the organization.',
		default: [],
		type: 'multiOptions',
		routing: {
			send: {
				type: 'query',
				property: 'projectIds',
				value: '={{ $value.length ? $value.join(\',\') : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.branches.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjectsMulti'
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
					'sourceFiles'
				],
				operation: [
					'api.branches.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.getMany'
				]
			}
		},
		placeholder: 'createdAt desc,name,priority'
	},
	{
		displayName: 'Branch Id',
		name: 'branchId',
		description: 'Filter directories by `branchId`\n\n__Note:__ Can\'t be used with `directoryId` in the same request.\n\nTo list the directories from all the nested levels within the branch, ensure to use the `recursion` parameter with the `branchId` parameter.',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.getMany'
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
		displayName: 'Directory Id',
		name: 'directoryId',
		description: 'Filter directories by `directoryId`\n\n__Note:__ Can\'t be used with `branchId` in the same request.\n\nTo list the directories from all the nested levels within the directory, ensure to use the `recursion` parameter with the `directoryId` parameter.',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.getMany'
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
		displayName: 'Filter',
		name: 'filter',
		description: 'Filter directories by `name`',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'filter',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.getMany'
				]
			}
		}
	},
	{
		displayName: 'Recursion',
		name: 'recursion',
		description: 'Use to list directories recursively\n\n__Note:__ Works only when `directoryId` or `branchId` parameter is specified',
		default: true,
		type: 'boolean',
		routing: {
			send: {
				type: 'query',
				property: 'recursion',
				value: '={{ $value }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Name',
		required: true,
		name: 'name',
		type: 'string',
		default: '',
		description: 'Directory name\n\n__Note:__ Can\'t contain `\\ / : * ? " < > |` symbols',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.post'
				]
			}
		},
		placeholder: 'main'
	},
	{
		displayName: 'Branch Id',
		name: 'branchId',
		type: 'options',
		default: '',
		description: 'Branch identifier. Get via [List Branches](#operation/api.projects.branches.getMany)\n\n__Note:__ Can\'t be used with `directoryId` in same request',
		routing: {
			send: {
				property: 'branchId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.post'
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
		displayName: 'Directory Id',
		name: 'directoryId',
		type: 'options',
		default: '',
		description: 'Parent Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany)\n\n__Note:__ Can\'t be used with `branchId` in same request',
		routing: {
			send: {
				property: 'directoryId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.post'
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
		displayName: 'Title',
		name: 'title',
		type: 'string',
		default: '',
		description: 'Use to provide more details for translators. Title is available in UI only',
		routing: {
			send: {
				property: 'title',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.post'
				]
			}
		},
		placeholder: '<Description materials>'
	},
	{
		displayName: 'Export Pattern',
		name: 'exportPattern',
		type: 'string',
		default: '',
		description: 'Directory export pattern. Defines directory name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols',
		routing: {
			send: {
				property: 'exportPattern',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.post'
				]
			}
		},
		placeholder: '/localization/%locale%/%file_name%'
	},
	{
		displayName: 'Priority',
		name: 'priority',
		type: 'options',
		default: '',
		description: 'Defines priority level for each branch',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'low',
				value: 'low'
			},
			{
				name: 'normal',
				value: 'normal'
			},
			{
				name: 'high',
				value: 'high'
			}
		],
		routing: {
			send: {
				property: 'priority',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.post'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Directory Id',
		name: 'directoryId',
		required: true,
		description: 'Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.get'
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
		displayName: 'Project Id',
		name: 'projectId',
		required: true,
		description: 'Project Identifier. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.delete'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Directory Id',
		name: 'directoryId',
		required: true,
		description: 'Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.delete'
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
		displayName: 'Prefer',
		name: 'Prefer',
		description: '**[Recommended]** Set to `respond-async` (RFC 7240) to delete asynchronously. The endpoint then returns 202 with a delete operation to poll.',
		default: '',
		type: 'string',
		routing: {
			request: {
				headers: {
					Prefer: '={{ $value }}'
				}
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.delete'
				]
			}
		},
		placeholder: 'respond-async'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.patch'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Directory Id',
		name: 'directoryId',
		required: true,
		description: 'Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.patch'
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
		displayName: 'Project Id',
		name: 'projectId',
		required: true,
		description: 'Project Identifier. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.jobs.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Directory Id',
		name: 'directoryId',
		required: true,
		description: 'Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.jobs.get'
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
		displayName: 'Job Identifier',
		name: 'jobIdentifier',
		required: true,
		description: 'Delete operation identifier (UUID). Returned by the async DELETE (Prefer: respond-async).',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.jobs.get'
				]
			}
		}
	},
	{
		displayName: 'Filter',
		name: 'filter',
		required: true,
		description: 'Search directories by `name` or `title`',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'filter',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.directories.getMany'
				]
			}
		}
	},
	{
		displayName: 'Project Ids',
		name: 'projectIds',
		description: 'Project identifiers to search across. Get via [List Projects](#operation/api.projects.getMany). It can be one project or a list of comma-separated ones (max 50). Optional — omit to search all projects you can access in the organization.',
		default: [],
		type: 'multiOptions',
		routing: {
			send: {
				type: 'query',
				property: 'projectIds',
				value: '={{ $value.length ? $value.join(\',\') : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.directories.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjectsMulti'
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
					'sourceFiles'
				],
				operation: [
					'api.directories.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.getMany'
				]
			}
		},
		placeholder: 'createdAt desc,name,priority'
	},
	{
		displayName: 'Branch Id',
		name: 'branchId',
		description: 'List branch files\n\n__Note:__ Can\'t be used with `directoryId` in the same request.\n\nTo list the files from all the nested levels within the branch, ensure to use the `recursion` parameter with the `branchId` parameter.',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.getMany'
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
		displayName: 'Directory Id',
		name: 'directoryId',
		description: 'List directory files\n\n__Note:__ Can\'t be used with `branchId` in the same request.\n\nTo list the files from all the nested levels within the directory, ensure to use the `recursion` parameter with the `directoryId` parameter.',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.getMany'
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
		displayName: 'Filter',
		name: 'filter',
		description: 'Filter files by `name`',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'filter',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.getMany'
				]
			}
		}
	},
	{
		displayName: 'Recursion',
		name: 'recursion',
		description: 'Use to list files recursively\n\n__Note:__ Works only when `directoryId` or `branchId` parameter is specified',
		default: true,
		type: 'boolean',
		routing: {
			send: {
				type: 'query',
				property: 'recursion',
				value: '={{ $value }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Storage Id',
		required: true,
		name: 'storageId',
		type: 'options',
		default: '',
		description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany)',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getStorages'
		}
	},
	{
		displayName: 'Name',
		required: true,
		name: 'name',
		type: 'string',
		default: '',
		description: 'File name\n\n__Note:__ Can\'t contain `\\ / : * ? " < > |` symbols.\n *\n * `ZIP` files are not allowed.',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
				]
			}
		},
		placeholder: 'umbrella_app.xliff'
	},
	{
		displayName: 'Branch Id',
		name: 'branchId',
		type: 'options',
		default: '',
		description: 'Branch Identifier — defines branch to which file will be added. Get via [List Branches](#operation/api.projects.branches.getMany)\n\n__Note:__ Can\'t be used with `directoryId` in same request',
		routing: {
			send: {
				property: 'branchId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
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
		displayName: 'Directory Id',
		name: 'directoryId',
		type: 'options',
		default: '',
		description: 'Directory Identifier — defines directory to which file will be added. Get via [List Directories](#operation/api.projects.directories.getMany)\n\n__Note:__ Can\'t be used with `branchId` in same request',
		routing: {
			send: {
				property: 'directoryId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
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
		displayName: 'Title',
		name: 'title',
		type: 'string',
		default: '',
		description: 'Use to provide more details for translators. Title is available in UI only',
		routing: {
			send: {
				property: 'title',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
				]
			}
		},
		placeholder: 'source_app_info'
	},
	{
		displayName: 'Context',
		name: 'context',
		type: 'string',
		default: '',
		description: 'Use to provide context about whole file',
		routing: {
			send: {
				property: 'context',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value || undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
				]
			}
		},
		placeholder: 'Additional context valuable for translators'
	},
	{
		displayName: 'Type',
		name: 'type',
		type: 'options',
		default: '',
		description: 'File type. Default is `auto`\n\n__Note:__ Use `docx` type to import each cell as a separate source string for XLSX file',
		options: [
			{
				name: '-',
				value: ''
			},
			{
				name: 'auto',
				value: 'auto',
				description: 'Try to detect file type by extension or MIME type. An empty value works the same'
			},
			{
				name: 'android',
				value: 'android',
				description: 'Android (*.xml)'
			},
			{
				name: 'macosx',
				value: 'macosx',
				description: 'Mac OS X / iOS (*.strings)'
			},
			{
				name: 'resx',
				value: 'resx',
				description: '.NET, Windows Phone (*.resx)'
			},
			{
				name: 'properties',
				value: 'properties',
				description: 'Java (*.properties)'
			},
			{
				name: 'gettext',
				value: 'gettext',
				description: 'GNU GetText (*.po, *.pot)'
			},
			{
				name: 'yaml',
				value: 'yaml',
				description: 'Ruby On Rails (*.yaml, *.yml)'
			},
			{
				name: 'php',
				value: 'php',
				description: 'Hypertext Preprocessor (*.php)'
			},
			{
				name: 'json',
				value: 'json',
				description: 'Generic JSON (*.json)'
			},
			{
				name: 'xml',
				value: 'xml',
				description: 'Generic XML (*.xml)'
			},
			{
				name: 'ini',
				value: 'ini',
				description: 'Generic INI (*.ini)'
			},
			{
				name: 'rc',
				value: 'rc',
				description: 'Windows Resources (*.rc)'
			},
			{
				name: 'resw',
				value: 'resw',
				description: 'Windows 8 Metro (*.resw)'
			},
			{
				name: 'resjson',
				value: 'resjson',
				description: 'Windows 8 Metro (*.resjson)'
			},
			{
				name: 'qtts',
				value: 'qtts',
				description: 'Nokia Qt (*.ts)'
			},
			{
				name: 'joomla',
				value: 'joomla',
				description: 'Joomla localizable resources (*.ini)'
			},
			{
				name: 'chrome',
				value: 'chrome',
				description: 'Google Chrome Extension (*.json)'
			},
			{
				name: 'dtd',
				value: 'dtd',
				description: 'Mozilla DTD (*.dtd)'
			},
			{
				name: 'dklang',
				value: 'dklang',
				description: 'Delphi DKLang (*.dklang)'
			},
			{
				name: 'flex',
				value: 'flex',
				description: 'Flex (*.properties)'
			},
			{
				name: 'nsh',
				value: 'nsh',
				description: 'NSIS Installer Resources (*.nsh)'
			},
			{
				name: 'wxl',
				value: 'wxl',
				description: 'WiX Installer (*.wxl)'
			},
			{
				name: 'xliff',
				value: 'xliff',
				description: 'XLIFF (*.xliff, *.xlf)'
			},
			{
				name: 'xliff_two',
				value: 'xliff_two',
				description: 'XLIFF 2.0 (*.xliff, *.xlf)'
			},
			{
				name: 'html',
				value: 'html',
				description: 'HTML (*.html, *.htm, *.xhtml, *.xhtm, *.xht, *.hbs, *.liquid)'
			},
			{
				name: 'haml',
				value: 'haml',
				description: 'Haml (*.haml)'
			},
			{
				name: 'txt',
				value: 'txt',
				description: 'Plain Text (*.txt)'
			},
			{
				name: 'csv',
				value: 'csv',
				description: 'Comma Separated Values (*.csv)'
			},
			{
				name: 'md',
				value: 'md',
				description: 'Markdown (*.md, *.text, *.markdown...)'
			},
			{
				name: 'mdx_v1',
				value: 'mdx_v1',
				description: 'MDX (v1) (*.mdx)'
			},
			{
				name: 'mdx_v2',
				value: 'mdx_v2',
				description: 'MDX (v2) (*.mdx)'
			},
			{
				name: 'flsnp',
				value: 'flsnp',
				description: 'MadCap Flare (*.flnsp, .flpgpl .fltoc)'
			},
			{
				name: 'fm_html',
				value: 'fm_html',
				description: 'Jekyll HTML (*.html)'
			},
			{
				name: 'fm_md',
				value: 'fm_md',
				description: 'Jekyll Markdown (*.md)'
			},
			{
				name: 'mediawiki',
				value: 'mediawiki',
				description: 'MediaWiki (*.wiki, *.wikitext, *.mediawiki)'
			},
			{
				name: 'docx',
				value: 'docx',
				description: 'Microsoft Office, OpenOffice.org Documents, Adobe InDesign, Adobe FrameMaker(*.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm, *.odt, *.ods, *.odg, *.odp, *.imdl, *.mif)'
			},
			{
				name: 'vsdx',
				value: 'vsdx',
				description: 'Microsoft Visio (*.vsdx, *.vsdm)'
			},
			{
				name: 'pdf',
				value: 'pdf',
				description: 'PDF (*.pdf)'
			},
			{
				name: 'xlsx',
				value: 'xlsx',
				description: 'Microsoft Excel (*.xlsx)'
			},
			{
				name: 'sbv',
				value: 'sbv',
				description: 'Youtube .sbv (*.sbv)'
			},
			{
				name: 'properties_play',
				value: 'properties_play',
				description: 'Play Framework'
			},
			{
				name: 'properties_xml',
				value: 'properties_xml',
				description: 'Java Application (*.xml)'
			},
			{
				name: 'maxthon',
				value: 'maxthon',
				description: 'Maxthon Browser (*.ini)'
			},
			{
				name: 'go_json',
				value: 'go_json',
				description: 'Go (*.gotext.json)'
			},
			{
				name: 'dita',
				value: 'dita',
				description: 'DITA Document (*.dita, *.ditamap)'
			},
			{
				name: 'idml',
				value: 'idml',
				description: 'Adobe InDesign (*.idml)'
			},
			{
				name: 'mif',
				value: 'mif',
				description: 'Adobe FrameMaker (*.mif)'
			},
			{
				name: 'stringsdict',
				value: 'stringsdict',
				description: 'iOS (*.stringsdict)'
			},
			{
				name: 'plist',
				value: 'plist',
				description: 'Mac OS property list (*.plist)'
			},
			{
				name: 'vtt',
				value: 'vtt',
				description: 'Video Subtitling and WebVTT (*.vtt)'
			},
			{
				name: 'vdf',
				value: 'vdf',
				description: 'Steamworks Localization Valve Data File (*.vdf)'
			},
			{
				name: 'srt',
				value: 'srt',
				description: 'SubRip .srt (*.srt)'
			},
			{
				name: 'stf',
				value: 'stf',
				description: 'Salesforce (*.stf)'
			},
			{
				name: 'toml',
				value: 'toml',
				description: 'Toml (*.toml)'
			},
			{
				name: 'contentful_rt',
				value: 'contentful_rt',
				description: 'Contentful (*.json)'
			},
			{
				name: 'svg',
				value: 'svg',
				description: 'SVG (*.svg)'
			},
			{
				name: 'js',
				value: 'js',
				description: 'JavaScript (*.js)'
			},
			{
				name: 'coffee',
				value: 'coffee',
				description: 'CoffeeScript (*.coffee)'
			},
			{
				name: 'ts',
				value: 'ts',
				description: 'TypeScript (*.ts)'
			},
			{
				name: 'i18next_json',
				value: 'i18next_json',
				description: 'i18next (*.json)'
			},
			{
				name: 'xaml',
				value: 'xaml',
				description: 'XAML (*.xaml)'
			},
			{
				name: 'arb',
				value: 'arb',
				description: 'Application Resource Bundle (*.arb)'
			},
			{
				name: 'adoc',
				value: 'adoc',
				description: 'AsciiDoc (*.adoc)'
			},
			{
				name: 'fbt',
				value: 'fbt',
				description: 'Facebook FBT (*.json)'
			},
			{
				name: 'webxml',
				value: 'webxml',
				description: 'Web XML'
			},
			{
				name: 'nestjs_i18n',
				value: 'nestjs_i18n',
				description: 'NestJS i18n'
			},
			{
				name: 'loc',
				value: 'loc',
				description: 'LOC (*.loc)'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
				]
			}
		},
		placeholder: '1'
	},
	{
		displayName: 'Import Options',
		name: 'importOptions',
		description: 'Select configuration type',
		default: {},
		type: 'fixedCollection',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
				]
			}
		},
		options: [
			{
				displayName: 'Spreadsheet File Import Options',
				name: '_spreadsheetFileImportOptions',
				values: [
					{
						displayName: 'First Line Contains Header',
						name: 'firstLineContainsHeader',
						type: 'boolean',
						default: false,
						description: 'If `true`, the first row of the file is treated as a header and is not imported.\n\n__Note:__ For XLSX files with `parserVersion` 9 or later, the header is the first non-empty row of each sheet',
						placeholder: 'false'
					},
					{
						displayName: 'Import Hidden Sheets',
						name: 'importHiddenSheets',
						type: 'boolean',
						default: true,
						description: 'If `true`, hidden sheets are imported',
						placeholder: 'false'
					},
					{
						displayName: 'Import Hidden Rows',
						name: 'importHiddenRows',
						type: 'boolean',
						default: true,
						description: 'If `true`, hidden rows are imported',
						placeholder: 'false'
					},
					{
						displayName: 'Import Eq Suggestions',
						name: 'importEqSuggestions',
						type: 'boolean',
						default: false,
						description: 'If `true`, translations identical to the source strings are imported. Applies only when adding a file with `importTranslations` set to `true`',
						placeholder: 'true'
					},
					{
						displayName: 'Auto Approve Imported',
						name: 'autoApproveImported',
						type: 'boolean',
						default: false,
						description: 'If `true`, the imported translations are approved automatically. Applies only when adding a file with `importTranslations` set to `true`',
						placeholder: 'true'
					},
					{
						displayName: 'Translate Hidden',
						name: 'translateHidden',
						type: 'boolean',
						default: false,
						description: 'If `true`, translations of hidden strings are imported. Applies only when adding a file with `importTranslations` set to `true`',
						placeholder: 'false'
					},
					{
						displayName: 'Add To Tm',
						name: 'addToTm',
						type: 'boolean',
						default: false,
						description: 'If `true`, the imported translations are added to Translation Memory. Applies only when adding a file with `importTranslations` set to `true`',
						placeholder: 'true'
					},
					{
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: false,
						description: 'If `true`, long texts are split into smaller text segments.\n\n__Note:__ When this option is enabled, translations from the language columns may not be imported for texts split into several segments'
					},
					{
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					},
					{
						displayName: 'Import Translations',
						name: 'importTranslations',
						type: 'boolean',
						default: false,
						description: 'If `true`, translations from the language columns defined in `scheme` are imported along with the source strings',
						placeholder: 'true'
					},
					{
						displayName: 'Spreadsheet File Import Schema',
						name: 'scheme',
						type: 'fixedCollection',
						default: {},
						description: 'Defines data columns mapping. The column numbering starts at 0',
						placeholder: 'Add Field',
						options: [
							{
								displayName: 'Fields',
								name: 'fields',
								values: [
									{
										displayName: 'None',
										name: 'none',
										type: 'number',
										default: 0,
										description: 'Defines empty column'
									},
									{
										displayName: 'Identifier',
										name: 'identifier',
										type: 'number',
										default: 0,
										description: 'Defines identifier column number'
									},
									{
										displayName: 'Source Phrase',
										name: 'sourcePhrase',
										type: 'number',
										default: 0,
										description: 'Defines source phrase column number'
									},
									{
										displayName: 'Source Or Translation',
										name: 'sourceOrTranslation',
										type: 'number',
										default: 0,
										description: 'Defines source or translation column number'
									},
									{
										displayName: 'Translation',
										name: 'translation',
										type: 'number',
										default: 0,
										description: 'Defines translation column number'
									},
									{
										displayName: 'Context',
										name: 'context',
										type: 'number',
										default: 0,
										description: 'Defines context column number'
									},
									{
										displayName: 'Max Length',
										name: 'maxLength',
										type: 'number',
										default: 0,
										description: 'Defines max length column number'
									},
									{
										displayName: 'Translatable',
										name: 'translatable',
										type: 'number',
										default: 0,
										description: 'Defines visible status `yes` as show and `no` as hidden'
									},
									{
										displayName: 'Labels',
										name: 'labels',
										type: 'number',
										default: 0,
										description: 'Defines labels column number'
									},
									{
										displayName: 'Additional Properties',
										name: 'spread:additionalProperties',
										description: 'Defines column number for the specified language. Use language identifier as a key (e.g., `en`, `de`) and column number as a value',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										placeholder: 'Add Property',
										options: [
											{
												displayName: 'Items',
												name: 'items',
												values: [
													{
														displayName: 'Key',
														name: 'key',
														type: 'string',
														default: ''
													},
													{
														displayName: 'Value',
														name: 'value',
														type: 'number',
														default: 0,
														description: 'Defines column number for the specified language. Use language identifier as a key (e.g., `en`, `de`) and column number as a value',
														placeholder: '0'
													}
												]
											}
										]
									}
								]
							}
						]
					}
				]
			},
			{
				displayName: 'Xml File Import Options',
				name: '_xmlFileImportOptions',
				values: [
					{
						displayName: 'Translate Content',
						name: 'translateContent',
						type: 'boolean',
						default: true,
						description: 'Defines whether to translate texts placed inside the tags'
					},
					{
						displayName: 'Translate Attributes',
						name: 'translateAttributes',
						type: 'boolean',
						default: true,
						description: 'Defines whether to translate tags attributes'
					},
					{
						displayName: 'Inline Tags',
						name: 'inlineTags',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Specify tags that should be considered inline',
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
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: true,
						description: 'Defines whether to split long texts into smaller text segments.\n\n  __Important!__ This option disables the possibility to upload existing translations for XML files when enabled.'
					},
					{
						displayName: 'Translatable Elements',
						name: 'translatableElements',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'This is an array of strings, where each item is the XPaths to DOM element that should be imported.\n\nSupported XPath patterns:\n- `/path/to/node` — Absolute path to a specific node\n- `/path/to/attribute[@attr]` — Absolute path to an attribute\n- `//node` — All nodes with the specified name\n- `//[@attr]` — All elements with the specified attribute\n- `nodeone/nodetwo` — Relative path\n- `/nodeone//nodetwo` — Mixed absolute and descendant path\n- `//node[@attr]` — All nodes with the specified name and attribute',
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
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					}
				]
			},
			{
				displayName: 'WebXml File Import Options',
				name: '_webXmlFileImportOptions',
				values: [
					{
						displayName: 'Inline Tags',
						name: 'inlineTags',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Specify tags that should be considered inline',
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
						displayName: 'Hide Attribute Values',
						name: 'hideAttributeValues',
						type: 'boolean',
						default: false,
						description: 'HTML attributes (e.g., src, href, data) will be imported as hidden strings.'
					},
					{
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: true,
						description: 'Defines whether to split long texts into smaller text segments.'
					},
					{
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n   Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					}
				]
			},
			{
				displayName: 'Docx File Import Options',
				name: '_docxFileImportOptions',
				values: [
					{
						displayName: 'Clean Tags Aggressively',
						name: 'cleanTagsAggressively',
						type: 'boolean',
						default: false,
						description: 'When checked, strips additional formatting tags related to text spacing.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm'
					},
					{
						displayName: 'Translate Hidden Text',
						name: 'translateHiddenText',
						type: 'boolean',
						default: false,
						description: 'When checked, exposes hidden text for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm'
					},
					{
						displayName: 'Translate Hyperlink Urls',
						name: 'translateHyperlinkUrls',
						type: 'boolean',
						default: false,
						description: 'When checked, exposes hidden hyperlinks for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm'
					},
					{
						displayName: 'Translate Hidden Rows And Columns',
						name: 'translateHiddenRowsAndColumns',
						type: 'boolean',
						default: false,
						description: 'When checked, exposes hidden rows and columns for translation.\n\n__Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm'
					},
					{
						displayName: 'Import Notes',
						name: 'importNotes',
						type: 'boolean',
						default: true,
						description: 'When checked, expose slide notes for translation.\n\n__Note:__ Works only for files with the following extensions: *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm'
					},
					{
						displayName: 'Import Hidden Slides',
						name: 'importHiddenSlides',
						type: 'boolean',
						default: false,
						description: 'When checked, exposes hidden slides for translation.\n\n__Note:__ Works only for files with the following extensions: *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm'
					},
					{
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: true,
						description: 'Defines whether to split long texts into smaller text segments.\n\n  __Important!__ This option disables the possibility to upload existing translations for XML files when enabled.'
					},
					{
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					},
					{
						displayName: 'Translate Doc Properties',
						name: 'translateDocProperties',
						type: 'boolean',
						default: false,
						description: 'When checked, exposes document properties such as title, subject, and creator for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm'
					},
					{
						displayName: 'Translate Comments',
						name: 'translateComments',
						type: 'boolean',
						default: true,
						description: 'When checked, exposes comments for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm'
					},
					{
						displayName: 'Ignore Whitespace Styles',
						name: 'ignoreWhitespaceStyles',
						type: 'boolean',
						default: false,
						description: 'When checked, formatting that differs only in whitespace no longer produces separate tags.\n\n__Note:__ Can be set only when `cleanTagsAggressively` is enabled'
					},
					{
						displayName: 'Add Tab As Character',
						name: 'addTabAsCharacter',
						type: 'boolean',
						default: false,
						description: 'When checked, a tab inside a text run is exposed as a character instead of a tag.'
					},
					{
						displayName: 'Add Line Separator As Character',
						name: 'addLineSeparatorAsCharacter',
						type: 'boolean',
						default: false,
						description: 'When checked, a line break inside a text run is exposed as `lineSeparatorReplacement` instead of a tag.'
					},
					{
						displayName: 'Line Separator Replacement',
						name: 'lineSeparatorReplacement',
						type: 'string',
						default: '',
						description: 'Character that replaces a line break when `addLineSeparatorAsCharacter` is enabled.\n\n__Note:__ Must be exactly one character',
						placeholder: '\n'
					},
					{
						displayName: 'Replace No Break Hyphen Tag',
						name: 'replaceNoBreakHyphenTag',
						type: 'boolean',
						default: false,
						description: 'When checked, a non-breaking hyphen is exposed as a character instead of a tag.'
					},
					{
						displayName: 'Ignore Soft Hyphen Tag',
						name: 'ignoreSoftHyphenTag',
						type: 'boolean',
						default: false,
						description: 'When checked, soft hyphens are removed instead of being exposed as tags.'
					},
					{
						displayName: 'Complex Field Definitions To Extract',
						name: 'complexFieldDefinitionsToExtract',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Word complex field types whose text is exposed for translation.\n\n__Note:__ `HYPERLINK` is always extracted and can\'t be removed',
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
						displayName: 'Translate Word Headers Footers',
						name: 'translateWordHeadersFooters',
						type: 'boolean',
						default: true,
						description: 'When checked, exposes headers and footers for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm'
					},
					{
						displayName: 'Translate Word Graphic Name',
						name: 'translateWordGraphicName',
						type: 'boolean',
						default: true,
						description: 'When checked, exposes the name of a shape or image for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm'
					},
					{
						displayName: 'Translate Word Graphic Description',
						name: 'translateWordGraphicDescription',
						type: 'boolean',
						default: false,
						description: 'When checked, exposes the alternative text of a shape or image for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm'
					},
					{
						displayName: 'Ignore Word Font Colors',
						name: 'ignoreWordFontColors',
						type: 'boolean',
						default: false,
						description: 'When checked, excludes text whose font color falls between `wordFontColorsMinIgnoranceThreshold` and `wordFontColorsMaxIgnoranceThreshold` from translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm'
					},
					{
						displayName: 'Word Font Colors Min Ignorance Threshold',
						name: 'wordFontColorsMinIgnoranceThreshold',
						type: 'string',
						default: '',
						description: 'Darkest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means black. Must not be lighter than `wordFontColorsMaxIgnoranceThreshold` in any color channel.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm',
						placeholder: 'A6A6A6'
					},
					{
						displayName: 'Word Font Colors Max Ignorance Threshold',
						name: 'wordFontColorsMaxIgnoranceThreshold',
						type: 'string',
						default: '',
						description: 'Lightest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means white.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm',
						placeholder: 'FFFFFF'
					},
					{
						displayName: 'Exclude Word Styles',
						name: 'excludeWordStyles',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Paragraph style names singled out by `translateWordInExcludeStyleMode`, for example `Heading1`.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm',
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
						displayName: 'Translate Word In Exclude Style Mode',
						name: 'translateWordInExcludeStyleMode',
						type: 'boolean',
						default: true,
						description: 'How `excludeWordStyles` is read. If `true`, the listed styles are excluded from translation; if `false`, only they are translated.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm'
					},
					{
						displayName: 'Word Highlight Colors',
						name: 'wordHighlightColors',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Word highlight colors singled out by `translateWordInExcludeHighlightMode`. One of: `black`, `blue`, `cyan`, `green`, `magenta`, `red`, `yellow`, `white`, `darkBlue`, `darkCyan`, `darkGreen`, `darkMagenta`, `darkRed`, `darkYellow`, `darkGray`, `lightGray`, `none`.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm',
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
						displayName: 'Translate Word In Exclude Highlight Mode',
						name: 'translateWordInExcludeHighlightMode',
						type: 'boolean',
						default: true,
						description: 'How `wordHighlightColors` is read. If `true`, text with the listed highlights is excluded from translation; if `false`, only it is translated.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm'
					},
					{
						displayName: 'Translate Word Exclude Colors',
						name: 'translateWordExcludeColors',
						type: 'boolean',
						default: false,
						description: 'When checked, excludes text whose color is listed in `wordExcludedColors` from translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm'
					},
					{
						displayName: 'Word Excluded Colors',
						name: 'wordExcludedColors',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Text colors excluded from translation when `translateWordExcludeColors` is enabled, each six hexadecimal digits with an optional leading hash.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm',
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
						displayName: 'Translate Excel Cells Copied',
						name: 'translateExcelCellsCopied',
						type: 'boolean',
						default: true,
						description: 'When checked, a cell whose text is shared with another cell is exposed once for translation.\n\n__Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm'
					},
					{
						displayName: 'Translate Excel Sheet Names',
						name: 'translateExcelSheetNames',
						type: 'boolean',
						default: false,
						description: 'When checked, exposes worksheet names for translation.\n\n__Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm'
					},
					{
						displayName: 'Excel Excluded Colors',
						name: 'excelExcludedColors',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Cell fill colors whose cells are excluded from translation, each the six-digit RGB with an optional leading hash, not the eight-digit ARGB stored in the file.\n\n__Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm',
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
						displayName: 'Translate Excel Diagram Data',
						name: 'translateExcelDiagramData',
						type: 'boolean',
						default: false,
						description: 'When checked, exposes text inside SmartArt and diagram data for translation.\n\n__Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm'
					},
					{
						displayName: 'Translate Excel Drawings',
						name: 'translateExcelDrawings',
						type: 'boolean',
						default: false,
						description: 'When checked, exposes text inside drawings and shapes on a worksheet for translation.\n\n__Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm'
					}
				]
			},
			{
				displayName: 'Vsdx File Import Options',
				name: '_vsdxFileImportOptions',
				values: [
					{
						displayName: 'Clean Tags Aggressively',
						name: 'cleanTagsAggressively',
						type: 'boolean',
						default: false,
						description: 'When checked, strips additional formatting tags related to text spacing.'
					},
					{
						displayName: 'Translate Hyperlink Urls',
						name: 'translateHyperlinkUrls',
						type: 'boolean',
						default: false,
						description: 'When checked, exposes hidden hyperlinks for translation.'
					},
					{
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: true,
						description: 'Defines whether to split long texts into smaller text segments.'
					},
					{
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					}
				]
			},
			{
				displayName: 'Idml File Import Options',
				name: '_idmlFileImportOptions',
				values: [
					{
						displayName: 'Inline Hyperlink Text',
						name: 'inlineHyperlinkText',
						type: 'boolean',
						default: false,
						description: 'When checked, a hyperlink\'s text is extracted as part of the surrounding sentence so it can be translated in context, instead of appearing as a separate non-editable tag.\n\n__Note:__ Works only for files imported with the `idml8` parser.'
					},
					{
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: true,
						description: 'Defines whether to split long texts into smaller text segments.'
					},
					{
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					}
				]
			},
			{
				displayName: 'Html File Import Options',
				name: '_htmlFileImportOptions',
				values: [
					{
						displayName: 'Excluded Elements',
						name: 'excludedElements',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Specify CSS selectors for elements that should not be imported',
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
						displayName: 'Inline Tags',
						name: 'inlineTags',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Specify tags that should be considered inline',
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
						displayName: 'Hide Attribute Values',
						name: 'hideAttributeValues',
						type: 'boolean',
						default: false,
						description: 'HTML attributes (e.g., src, href, data) will be imported as hidden strings.'
					},
					{
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: true,
						description: 'Defines whether to split long texts into smaller text segments.'
					},
					{
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					}
				]
			},
			{
				displayName: 'Html with Front Matter File Import Options',
				name: '_htmlWithFrontMatterFileImportOptions',
				values: [
					{
						displayName: 'Excluded Elements',
						name: 'excludedElements',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Specify CSS selectors for elements that should not be imported',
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
						displayName: 'Excluded Front Matter Elements',
						name: 'excludedFrontMatterElements',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Specify elements that should not be imported',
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
						displayName: 'Inline Tags',
						name: 'inlineTags',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Specify tags that should be considered inline',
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
						displayName: 'Hide Attribute Values',
						name: 'hideAttributeValues',
						type: 'boolean',
						default: false,
						description: 'HTML attributes (e.g., src, href, data) will be imported as hidden strings.'
					},
					{
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: true,
						description: 'Defines whether to split long texts into smaller text segments.'
					},
					{
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					}
				]
			},
			{
				displayName: 'MadCap Flare File Import Options',
				name: '_madCapFlareFileImportOptions',
				values: [
					{
						displayName: 'Excluded Elements',
						name: 'excludedElements',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'CSS selectors of the elements that are not imported. A MadCap element is selected by its name as written in the file, e.g. `MadCap:conditionalText`',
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
						displayName: 'Inline Tags',
						name: 'inlineTags',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Tags that are kept inside the string as inline tags, on top of the built-in ones (`MadCap:xref`, `MadCap:variable`, `MadCap:glossaryTerm`, `MadCap:toggler` and the inline HTML tags)',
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
						displayName: 'Hide Attribute Values',
						name: 'hideAttributeValues',
						type: 'boolean',
						default: true,
						description: 'If `true`, attribute values such as image sources and link targets are imported as hidden strings'
					},
					{
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: true,
						description: 'If `true`, long texts are split into smaller text segments'
					},
					{
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'ID of the storage with the SRX segmentation rules file. Get via [List Storages](#operation/api.storages.getMany).\n\nRead more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples)',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					}
				]
			},
			{
				displayName: 'Mdx v1 File Import Options',
				name: '_mdxV1FileImportOptions',
				values: [
					{
						displayName: 'Excluded Front Matter Elements',
						name: 'excludedFrontMatterElements',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Specify elements that should not be imported',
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
						displayName: 'Exclude Code Blocks',
						name: 'excludeCodeBlocks',
						type: 'boolean',
						default: false,
						description: 'Defines whether to import code blocks.'
					},
					{
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: true,
						description: 'Defines whether to split long texts into smaller text segments.'
					},
					{
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					}
				]
			},
			{
				displayName: 'Mdx v2 File Import Options',
				name: '_mdxV2FileImportOptions',
				values: [
					{
						displayName: 'Excluded Front Matter Elements',
						name: 'excludedFrontMatterElements',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Specify elements that should not be imported',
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
						displayName: 'Exclude Code Blocks',
						name: 'excludeCodeBlocks',
						type: 'boolean',
						default: false,
						description: 'Defines whether to import code blocks.'
					},
					{
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: true,
						description: 'Defines whether to split long texts into smaller text segments.'
					},
					{
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					}
				]
			},
			{
				displayName: 'Md File Import Options',
				name: '_mdFileImportOptions',
				values: [
					{
						displayName: 'Excluded Front Matter Elements',
						name: 'excludedFrontMatterElements',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Specify elements that should not be imported',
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
						displayName: 'Exclude Code Blocks',
						name: 'excludeCodeBlocks',
						type: 'boolean',
						default: false,
						description: 'Defines whether to import code blocks.'
					},
					{
						displayName: 'Inline Tags',
						name: 'inlineTags',
						type: 'fixedCollection',
						typeOptions: {
							multipleValues: true
						},
						default: {},
						description: 'Specify tags that should be considered inline',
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
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: true,
						description: 'Defines whether to split long texts into smaller text segments.'
					},
					{
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n   Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					}
				]
			},
			{
				displayName: 'StringCatalog File Import Options',
				name: '_stringCatalogFileImportOptions',
				values: [
					{
						displayName: 'Import Key As Source',
						name: 'importKeyAsSource',
						type: 'boolean',
						default: true,
						description: 'If `true`, the key is imported as the source string for strings that have no source text. If not set, the value from the String Catalog [file format settings](#operation/api.projects.file-format-settings.getMany) of the project is used (Parser configuration in the UI)'
					},
					{
						displayName: 'Import Translations',
						name: 'importTranslations',
						type: 'boolean',
						default: false,
						description: 'If `true`, the translations stored in the file are imported along with the source strings. If not set, the value from the String Catalog [file format settings](#operation/api.projects.file-format-settings.getMany) of the project is used (Parser configuration in the UI)'
					},
					{
						displayName: 'Escape Control Characters',
						name: 'escapeControlCharacters',
						type: 'boolean',
						default: false,
						description: 'If `true`, line breaks, tabs and backslashes in the strings are shown as `\\n`, `\\r`, `\\t` and `\\\\`, the way Android XML and iOS Strings files store them, and the exported file gets them back as characters. Changing it for an existing file keeps translations as they are, without conversion: after turning it off, `\\n` typed in translations is exported literally. If not set, the value from the String Catalog [file format settings](#operation/api.projects.file-format-settings.getMany) of the project is used (Parser configuration in the UI)'
					}
				]
			},
			{
				displayName: 'Adoc File Import Options',
				name: '_adocFileImportOptions',
				values: [
					{
						displayName: 'Exclude Include Directives',
						name: 'excludeIncludeDirectives',
						type: 'boolean',
						default: false,
						description: 'Skip Include Directives'
					}
				]
			},
			{
				displayName: 'Vdf File Import Options',
				name: '_vdfFileImportOptions',
				values: [
					{
						displayName: 'Convert Icu',
						name: 'convertIcu',
						type: 'boolean',
						default: true,
						description: 'Defines whether to convert placeholders to the ICU MessageFormat syntax.'
					},
					{
						displayName: 'Add Gender Argument',
						name: 'addGenderArgument',
						type: 'boolean',
						default: false,
						description: 'Defines whether to append _gender suffix to variable names when converting gender ICU to ICU MessageFormat.\n\n__Note:__ Can be enabled only when `convertIcu` is `true`.'
					}
				]
			},
			{
				displayName: 'Other Files Import Options',
				name: '_otherFilesImportOptions',
				values: [
					{
						displayName: 'Content Segmentation',
						name: 'contentSegmentation',
						type: 'boolean',
						default: false,
						description: 'Defines whether to split long texts into smaller text segments. Only for __xml__, __flsnp__, __docx__, __mif__, __idml__, __dita__, __android8__, __xliff13__, __xliff_two4__ files.\n\n__Note:__ When Content segmentation is enabled, the translation upload is handled by an experimental machine learning technology. To achieve the best results, we recommend uploading translation files with the same or as close as possible file structure as in source files.'
					},
					{
						displayName: 'Srx Storage Id',
						name: 'srxStorageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
						typeOptions: {
							loadOptionsMethod: 'getStorages'
						}
					}
				]
			}
		],
		routing: {
			send: {
				preSend: [
					normalizeFieldBody
				],
				property: 'importOptions',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		}
	},
	{
		displayName: 'Export Options',
		name: 'exportOptions',
		description: 'Select configuration type',
		default: {},
		type: 'fixedCollection',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
				]
			}
		},
		options: [
			{
				displayName: 'General File Export Options',
				name: '_generalFileExportOptions',
				values: [
					{
						displayName: 'Export Pattern',
						name: 'exportPattern',
						type: 'string',
						default: '',
						description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
					}
				]
			},
			{
				displayName: 'Property File Export Options',
				name: '_propertyFileExportOptions',
				values: [
					{
						displayName: 'Export Pattern',
						name: 'exportPattern',
						type: 'string',
						default: '',
						description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
					},
					{
						displayName: 'Escape Quotes',
						name: 'escapeQuotes',
						type: 'options',
						default: '',
						description: 'Defines how single quotes are escaped in exported translations',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: '0',
								value: 0,
								description: 'Do not escape single quote'
							},
							{
								name: '1',
								value: 1,
								description: 'Escape single quote by another single quote'
							},
							{
								name: '2',
								value: 2,
								description: 'Escape single quote by a backslash'
							},
							{
								name: '3',
								value: 3,
								description: 'Escape single quote by another single quote only in strings containing variables (`{0}`)'
							}
						]
					},
					{
						displayName: 'Escape Special Characters',
						name: 'escapeSpecialCharacters',
						type: 'options',
						default: '',
						description: 'Defines whether any special characters (=, :, ! and #) should be escaped by backslash in exported translations. You can add escape_special_characters per-file option.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: '0',
								value: 0,
								description: 'Do not escape special characters'
							},
							{
								name: '1',
								value: 1,
								description: 'Escape special characters by a backslash'
							}
						]
					}
				]
			},
			{
				displayName: 'JavaScript File Export Options',
				name: '_javaScriptFileExportOptions',
				values: [
					{
						displayName: 'Export Pattern',
						name: 'exportPattern',
						type: 'string',
						default: '',
						description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
					},
					{
						displayName: 'Export Quotes',
						name: 'exportQuotes',
						type: 'options',
						default: '',
						description: 'Quotes the exported strings are enclosed in. Default is `single`',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'single',
								value: 'single',
								description: 'Output will be enclosed in single quotes'
							},
							{
								name: 'double',
								value: 'double',
								description: 'Output will be enclosed in double quotes'
							}
						]
					}
				]
			},
			{
				displayName: 'Md File Export Options',
				name: '_mdFileExportOptions',
				values: [
					{
						displayName: 'Export Pattern',
						name: 'exportPattern',
						type: 'string',
						default: '',
						description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
					},
					{
						displayName: 'Strong Marker',
						name: 'strongMarker',
						type: 'options',
						default: '',
						description: 'Marker to use for strong.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'asterisk',
								value: 'asterisk'
							},
							{
								name: 'underscore',
								value: 'underscore'
							}
						]
					},
					{
						displayName: 'Emphasis Marker',
						name: 'emphasisMarker',
						type: 'options',
						default: '',
						description: 'Marker to use for emphasis.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'asterisk',
								value: 'asterisk'
							},
							{
								name: 'underscore',
								value: 'underscore'
							}
						]
					},
					{
						displayName: 'Unordered List Bullet',
						name: 'unorderedListBullet',
						type: 'options',
						default: '',
						description: 'Marker to use for unordered list bullet.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'asterisks',
								value: 'asterisks'
							},
							{
								name: 'plus',
								value: 'plus'
							},
							{
								name: 'dash',
								value: 'dash'
							}
						]
					},
					{
						displayName: 'Table Column Width',
						name: 'tableColumnWidth',
						type: 'options',
						default: '',
						description: 'Table formatting.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'consolidate',
								value: 'consolidate'
							},
							{
								name: 'evenly_distribute_cells',
								value: 'evenly_distribute_cells'
							}
						]
					},
					{
						displayName: 'Front Matter Quotes',
						name: 'frontMatterQuotes',
						type: 'options',
						default: '',
						description: 'Export front matter values in quotes.',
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
								name: 'single',
								value: 'single'
							},
							{
								name: 'double',
								value: 'double'
							}
						]
					}
				]
			},
			{
				displayName: 'Mdx v1 File Export Options',
				name: '_mdxV1FileExportOptions',
				values: [
					{
						displayName: 'Export Pattern',
						name: 'exportPattern',
						type: 'string',
						default: '',
						description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
					},
					{
						displayName: 'Strong Marker',
						name: 'strongMarker',
						type: 'options',
						default: '',
						description: 'Marker to use for strong.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'asterisk',
								value: 'asterisk'
							},
							{
								name: 'underscore',
								value: 'underscore'
							}
						]
					},
					{
						displayName: 'Emphasis Marker',
						name: 'emphasisMarker',
						type: 'options',
						default: '',
						description: 'Marker to use for emphasis.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'asterisk',
								value: 'asterisk'
							},
							{
								name: 'underscore',
								value: 'underscore'
							}
						]
					},
					{
						displayName: 'Unordered List Bullet',
						name: 'unorderedListBullet',
						type: 'options',
						default: '',
						description: 'Marker to use for unordered list bullet.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'asterisks',
								value: 'asterisks'
							},
							{
								name: 'plus',
								value: 'plus'
							},
							{
								name: 'dash',
								value: 'dash'
							}
						]
					},
					{
						displayName: 'Table Column Width',
						name: 'tableColumnWidth',
						type: 'options',
						default: '',
						description: 'Table formatting.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'consolidate',
								value: 'consolidate'
							},
							{
								name: 'evenly_distribute_cells',
								value: 'evenly_distribute_cells'
							}
						]
					}
				]
			},
			{
				displayName: 'Mdx v2 File Export Options',
				name: '_mdxV2FileExportOptions',
				values: [
					{
						displayName: 'Export Pattern',
						name: 'exportPattern',
						type: 'string',
						default: '',
						description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
					},
					{
						displayName: 'Strong Marker',
						name: 'strongMarker',
						type: 'options',
						default: '',
						description: 'Marker to use for strong.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'asterisk',
								value: 'asterisk'
							},
							{
								name: 'underscore',
								value: 'underscore'
							}
						]
					},
					{
						displayName: 'Emphasis Marker',
						name: 'emphasisMarker',
						type: 'options',
						default: '',
						description: 'Marker to use for emphasis.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'asterisk',
								value: 'asterisk'
							},
							{
								name: 'underscore',
								value: 'underscore'
							}
						]
					},
					{
						displayName: 'Unordered List Bullet',
						name: 'unorderedListBullet',
						type: 'options',
						default: '',
						description: 'Marker to use for unordered list bullet.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'asterisks',
								value: 'asterisks'
							},
							{
								name: 'plus',
								value: 'plus'
							},
							{
								name: 'dash',
								value: 'dash'
							}
						]
					},
					{
						displayName: 'Table Column Width',
						name: 'tableColumnWidth',
						type: 'options',
						default: '',
						description: 'Table formatting.',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'consolidate',
								value: 'consolidate'
							},
							{
								name: 'evenly_distribute_cells',
								value: 'evenly_distribute_cells'
							}
						]
					}
				]
			},
			{
				displayName: 'Docx File Export Options',
				name: '_docxFileExportOptions',
				values: [
					{
						displayName: 'Export Pattern',
						name: 'exportPattern',
						type: 'string',
						default: '',
						description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
					},
					{
						displayName: 'Allow Word Style Optimization',
						name: 'allowWordStyleOptimization',
						type: 'boolean',
						default: true,
						description: 'When checked, run properties in the exported document are minified against the style definitions instead of being kept verbatim.'
					},
					{
						displayName: 'Translate Excel Exclude Colors',
						name: 'translateExcelExcludeColors',
						type: 'boolean',
						default: false,
						description: 'When checked, excludes colored text runs inside a spreadsheet cell from translation.\n\n__Note:__ Applied when the file is parsed, even though it is set through `exportOptions`'
					}
				]
			}
		],
		routing: {
			send: {
				preSend: [
					normalizeFieldBody
				],
				property: 'exportOptions',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		}
	},
	{
		displayName: 'Excluded Target Languages',
		name: 'excludedTargetLanguages',
		type: 'multiOptions',
		default: [],
		description: 'Set Target Languages the file should not be translated into. Do not use this option if the file should be available for all project languages.',
		routing: {
			send: {
				property: 'excludedTargetLanguages',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getLanguagesMulti'
		}
	},
	{
		displayName: 'Attach Label Ids',
		name: 'attachLabelIds',
		type: 'multiOptions',
		default: [],
		description: 'Attach labels to strings. Get via [List Labels](#operation/api.projects.labels.getMany)',
		routing: {
			send: {
				property: 'attachLabelIds',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ $value }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjectLabelsMulti',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.get'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.get'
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
		displayName: 'Project Id',
		name: 'projectId',
		required: true,
		description: 'Project Identifier. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.put'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.put'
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
		displayName: 'Body',
		name: '_body',
		description: 'Select configuration type',
		default: {},
		type: 'fixedCollection',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.put'
				]
			}
		},
		options: [
			{
				displayName: 'Replace File From Storage',
				name: '_replaceFileFromStorage',
				values: [
					{
						displayName: 'Storage Id',
						name: 'storageId',
						type: 'options',
						default: '',
						description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany)',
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
						description: 'File name\n\n __Note:__ Can\'t contain `\\ / : * ? " < > |` symbols.',
						placeholder: 'umbrella_app.xliff'
					},
					{
						displayName: 'Update Option',
						name: 'updateOption',
						type: 'options',
						default: '',
						description: 'Defines whether to keep existing translations and approvals for updated strings',
						options: [
							{
								name: '-',
								value: ''
							},
							{
								name: 'clear_translations_and_approvals',
								value: 'clear_translations_and_approvals'
							},
							{
								name: 'keep_translations',
								value: 'keep_translations'
							},
							{
								name: 'keep_translations_and_approvals',
								value: 'keep_translations_and_approvals'
							}
						]
					},
					{
						displayName: 'File Import Options',
						name: 'importOptions',
						type: 'fixedCollection',
						default: {},
						description: undefined,
						options: [
							{
								displayName: 'Spreadsheet File Import Options',
								name: '_spreadsheetFileImportOptions',
								values: [
									{
										displayName: 'First Line Contains Header',
										name: 'firstLineContainsHeader',
										type: 'boolean',
										default: false,
										description: 'If `true`, the first row of the file is treated as a header and is not imported.\n\n__Note:__ For XLSX files with `parserVersion` 9 or later, the header is the first non-empty row of each sheet',
										placeholder: 'false'
									},
									{
										displayName: 'Import Hidden Sheets',
										name: 'importHiddenSheets',
										type: 'boolean',
										default: true,
										description: 'If `true`, hidden sheets are imported',
										placeholder: 'false'
									},
									{
										displayName: 'Import Hidden Rows',
										name: 'importHiddenRows',
										type: 'boolean',
										default: true,
										description: 'If `true`, hidden rows are imported',
										placeholder: 'false'
									},
									{
										displayName: 'Import Eq Suggestions',
										name: 'importEqSuggestions',
										type: 'boolean',
										default: false,
										description: 'If `true`, translations identical to the source strings are imported. Applies only when adding a file with `importTranslations` set to `true`',
										placeholder: 'true'
									},
									{
										displayName: 'Auto Approve Imported',
										name: 'autoApproveImported',
										type: 'boolean',
										default: false,
										description: 'If `true`, the imported translations are approved automatically. Applies only when adding a file with `importTranslations` set to `true`',
										placeholder: 'true'
									},
									{
										displayName: 'Translate Hidden',
										name: 'translateHidden',
										type: 'boolean',
										default: false,
										description: 'If `true`, translations of hidden strings are imported. Applies only when adding a file with `importTranslations` set to `true`',
										placeholder: 'false'
									},
									{
										displayName: 'Add To Tm',
										name: 'addToTm',
										type: 'boolean',
										default: false,
										description: 'If `true`, the imported translations are added to Translation Memory. Applies only when adding a file with `importTranslations` set to `true`',
										placeholder: 'true'
									},
									{
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: false,
										description: 'If `true`, long texts are split into smaller text segments.\n\n__Note:__ When this option is enabled, translations from the language columns may not be imported for texts split into several segments'
									},
									{
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									},
									{
										displayName: 'Import Translations',
										name: 'importTranslations',
										type: 'boolean',
										default: false,
										description: 'If `true`, translations from the language columns defined in `scheme` are imported along with the source strings',
										placeholder: 'true'
									},
									{
										displayName: 'Spreadsheet File Import Schema',
										name: 'scheme',
										type: 'fixedCollection',
										default: {},
										description: 'Defines data columns mapping. The column numbering starts at 0',
										placeholder: 'Add Field',
										options: [
											{
												displayName: 'Fields',
												name: 'fields',
												values: [
													{
														displayName: 'None',
														name: 'none',
														type: 'number',
														default: 0,
														description: 'Defines empty column'
													},
													{
														displayName: 'Identifier',
														name: 'identifier',
														type: 'number',
														default: 0,
														description: 'Defines identifier column number'
													},
													{
														displayName: 'Source Phrase',
														name: 'sourcePhrase',
														type: 'number',
														default: 0,
														description: 'Defines source phrase column number'
													},
													{
														displayName: 'Source Or Translation',
														name: 'sourceOrTranslation',
														type: 'number',
														default: 0,
														description: 'Defines source or translation column number'
													},
													{
														displayName: 'Translation',
														name: 'translation',
														type: 'number',
														default: 0,
														description: 'Defines translation column number'
													},
													{
														displayName: 'Context',
														name: 'context',
														type: 'number',
														default: 0,
														description: 'Defines context column number'
													},
													{
														displayName: 'Max Length',
														name: 'maxLength',
														type: 'number',
														default: 0,
														description: 'Defines max length column number'
													},
													{
														displayName: 'Translatable',
														name: 'translatable',
														type: 'number',
														default: 0,
														description: 'Defines visible status `yes` as show and `no` as hidden'
													},
													{
														displayName: 'Labels',
														name: 'labels',
														type: 'number',
														default: 0,
														description: 'Defines labels column number'
													},
													{
														displayName: 'Additional Properties',
														name: 'spread:additionalProperties',
														description: 'Defines column number for the specified language. Use language identifier as a key (e.g., `en`, `de`) and column number as a value',
														type: 'fixedCollection',
														typeOptions: {
															multipleValues: true
														},
														default: {},
														placeholder: 'Add Property',
														options: [
															{
																displayName: 'Items',
																name: 'items',
																values: [
																	{
																		displayName: 'Key',
																		name: 'key',
																		type: 'string',
																		default: ''
																	},
																	{
																		displayName: 'Value',
																		name: 'value',
																		type: 'number',
																		default: 0,
																		description: 'Defines column number for the specified language. Use language identifier as a key (e.g., `en`, `de`) and column number as a value',
																		placeholder: '0'
																	}
																]
															}
														]
													}
												]
											}
										]
									}
								]
							},
							{
								displayName: 'Xml File Import Options',
								name: '_xmlFileUpdateOptions',
								values: [
									{
										displayName: 'Translate Content',
										name: 'translateContent',
										type: 'boolean',
										default: true,
										description: 'Defines whether to translate texts placed inside the tags'
									},
									{
										displayName: 'Translate Attributes',
										name: 'translateAttributes',
										type: 'boolean',
										default: true,
										description: 'Defines whether to translate tags attributes'
									},
									{
										displayName: 'Inline Tags',
										name: 'inlineTags',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Specify tags that should be considered inline',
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
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: true,
										description: 'Defines whether to split long texts into smaller text segments.\n\n  __Important!__ This option disables the possibility to upload existing translations for XML files when enabled.'
									},
									{
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									}
								]
							},
							{
								displayName: 'WebXml File Import Options',
								name: '_webXmlFileImportOptions',
								values: [
									{
										displayName: 'Inline Tags',
										name: 'inlineTags',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Specify tags that should be considered inline',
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
										displayName: 'Hide Attribute Values',
										name: 'hideAttributeValues',
										type: 'boolean',
										default: false,
										description: 'HTML attributes (e.g., src, href, data) will be imported as hidden strings.'
									},
									{
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: true,
										description: 'Defines whether to split long texts into smaller text segments.'
									},
									{
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n   Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									}
								]
							},
							{
								displayName: 'Docx File Import Options',
								name: '_docxFileUpdateOptions',
								values: [
									{
										displayName: 'Clean Tags Aggressively',
										name: 'cleanTagsAggressively',
										type: 'boolean',
										default: false,
										description: 'When checked, strips additional formatting tags related to text spacing.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm'
									},
									{
										displayName: 'Translate Hidden Text',
										name: 'translateHiddenText',
										type: 'boolean',
										default: false,
										description: 'When checked, exposes hidden text for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm'
									},
									{
										displayName: 'Translate Hyperlink Urls',
										name: 'translateHyperlinkUrls',
										type: 'boolean',
										default: false,
										description: 'When checked, exposes hidden hyperlinks for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm'
									},
									{
										displayName: 'Translate Hidden Rows And Columns',
										name: 'translateHiddenRowsAndColumns',
										type: 'boolean',
										default: false,
										description: 'When checked, exposes hidden rows and columns for translation.\n\n__Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm'
									},
									{
										displayName: 'Import Notes',
										name: 'importNotes',
										type: 'boolean',
										default: true,
										description: 'When checked, expose slide notes for translation.\n\n__Note:__ Works only for files with the following extensions: *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm'
									},
									{
										displayName: 'Import Hidden Slides',
										name: 'importHiddenSlides',
										type: 'boolean',
										default: false,
										description: 'When checked, exposes hidden slides for translation.\n\n__Note:__ Works only for files with the following extensions: *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm'
									},
									{
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: true,
										description: 'Defines whether to split long texts into smaller text segments.\n\n __Important!__ This option disables the possibility to upload existing translations for XML files when enabled.'
									},
									{
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									},
									{
										displayName: 'Translate Doc Properties',
										name: 'translateDocProperties',
										type: 'boolean',
										default: false,
										description: 'When checked, exposes document properties such as title, subject, and creator for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm'
									},
									{
										displayName: 'Translate Comments',
										name: 'translateComments',
										type: 'boolean',
										default: true,
										description: 'When checked, exposes comments for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm'
									},
									{
										displayName: 'Ignore Whitespace Styles',
										name: 'ignoreWhitespaceStyles',
										type: 'boolean',
										default: false,
										description: 'When checked, formatting that differs only in whitespace no longer produces separate tags.\n\n__Note:__ Can be set only when `cleanTagsAggressively` is enabled'
									},
									{
										displayName: 'Add Tab As Character',
										name: 'addTabAsCharacter',
										type: 'boolean',
										default: false,
										description: 'When checked, a tab inside a text run is exposed as a character instead of a tag.'
									},
									{
										displayName: 'Add Line Separator As Character',
										name: 'addLineSeparatorAsCharacter',
										type: 'boolean',
										default: false,
										description: 'When checked, a line break inside a text run is exposed as `lineSeparatorReplacement` instead of a tag.'
									},
									{
										displayName: 'Line Separator Replacement',
										name: 'lineSeparatorReplacement',
										type: 'string',
										default: '',
										description: 'Character that replaces a line break when `addLineSeparatorAsCharacter` is enabled.\n\n__Note:__ Must be exactly one character',
										placeholder: '\n'
									},
									{
										displayName: 'Replace No Break Hyphen Tag',
										name: 'replaceNoBreakHyphenTag',
										type: 'boolean',
										default: false,
										description: 'When checked, a non-breaking hyphen is exposed as a character instead of a tag.'
									},
									{
										displayName: 'Ignore Soft Hyphen Tag',
										name: 'ignoreSoftHyphenTag',
										type: 'boolean',
										default: false,
										description: 'When checked, soft hyphens are removed instead of being exposed as tags.'
									},
									{
										displayName: 'Complex Field Definitions To Extract',
										name: 'complexFieldDefinitionsToExtract',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Word complex field types whose text is exposed for translation.\n\n__Note:__ `HYPERLINK` is always extracted and can\'t be removed',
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
										displayName: 'Translate Word Headers Footers',
										name: 'translateWordHeadersFooters',
										type: 'boolean',
										default: true,
										description: 'When checked, exposes headers and footers for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm'
									},
									{
										displayName: 'Translate Word Graphic Name',
										name: 'translateWordGraphicName',
										type: 'boolean',
										default: true,
										description: 'When checked, exposes the name of a shape or image for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm'
									},
									{
										displayName: 'Translate Word Graphic Description',
										name: 'translateWordGraphicDescription',
										type: 'boolean',
										default: false,
										description: 'When checked, exposes the alternative text of a shape or image for translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm'
									},
									{
										displayName: 'Ignore Word Font Colors',
										name: 'ignoreWordFontColors',
										type: 'boolean',
										default: false,
										description: 'When checked, excludes text whose font color falls between `wordFontColorsMinIgnoranceThreshold` and `wordFontColorsMaxIgnoranceThreshold` from translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm'
									},
									{
										displayName: 'Word Font Colors Min Ignorance Threshold',
										name: 'wordFontColorsMinIgnoranceThreshold',
										type: 'string',
										default: '',
										description: 'Darkest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means black. Must not be lighter than `wordFontColorsMaxIgnoranceThreshold` in any color channel.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm',
										placeholder: 'A6A6A6'
									},
									{
										displayName: 'Word Font Colors Max Ignorance Threshold',
										name: 'wordFontColorsMaxIgnoranceThreshold',
										type: 'string',
										default: '',
										description: 'Lightest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means white.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm',
										placeholder: 'FFFFFF'
									},
									{
										displayName: 'Exclude Word Styles',
										name: 'excludeWordStyles',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Paragraph style names singled out by `translateWordInExcludeStyleMode`, for example `Heading1`.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm',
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
										displayName: 'Translate Word In Exclude Style Mode',
										name: 'translateWordInExcludeStyleMode',
										type: 'boolean',
										default: true,
										description: 'How `excludeWordStyles` is read. If `true`, the listed styles are excluded from translation; if `false`, only they are translated.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm'
									},
									{
										displayName: 'Word Highlight Colors',
										name: 'wordHighlightColors',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Word highlight colors singled out by `translateWordInExcludeHighlightMode`. One of: `black`, `blue`, `cyan`, `green`, `magenta`, `red`, `yellow`, `white`, `darkBlue`, `darkCyan`, `darkGreen`, `darkMagenta`, `darkRed`, `darkYellow`, `darkGray`, `lightGray`, `none`.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm',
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
										displayName: 'Translate Word In Exclude Highlight Mode',
										name: 'translateWordInExcludeHighlightMode',
										type: 'boolean',
										default: true,
										description: 'How `wordHighlightColors` is read. If `true`, text with the listed highlights is excluded from translation; if `false`, only it is translated.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm'
									},
									{
										displayName: 'Translate Word Exclude Colors',
										name: 'translateWordExcludeColors',
										type: 'boolean',
										default: false,
										description: 'When checked, excludes text whose color is listed in `wordExcludedColors` from translation.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm'
									},
									{
										displayName: 'Word Excluded Colors',
										name: 'wordExcludedColors',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Text colors excluded from translation when `translateWordExcludeColors` is enabled, each six hexadecimal digits with an optional leading hash.\n\n__Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm',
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
										displayName: 'Translate Excel Cells Copied',
										name: 'translateExcelCellsCopied',
										type: 'boolean',
										default: true,
										description: 'When checked, a cell whose text is shared with another cell is exposed once for translation.\n\n__Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm'
									},
									{
										displayName: 'Translate Excel Sheet Names',
										name: 'translateExcelSheetNames',
										type: 'boolean',
										default: false,
										description: 'When checked, exposes worksheet names for translation.\n\n__Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm'
									},
									{
										displayName: 'Excel Excluded Colors',
										name: 'excelExcludedColors',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Cell fill colors whose cells are excluded from translation, each the six-digit RGB with an optional leading hash, not the eight-digit ARGB stored in the file.\n\n__Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm',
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
										displayName: 'Translate Excel Diagram Data',
										name: 'translateExcelDiagramData',
										type: 'boolean',
										default: false,
										description: 'When checked, exposes text inside SmartArt and diagram data for translation.\n\n__Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm'
									},
									{
										displayName: 'Translate Excel Drawings',
										name: 'translateExcelDrawings',
										type: 'boolean',
										default: false,
										description: 'When checked, exposes text inside drawings and shapes on a worksheet for translation.\n\n__Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm'
									}
								]
							},
							{
								displayName: 'Vsdx File Import Options',
								name: '_vsdxFileImportOptions',
								values: [
									{
										displayName: 'Clean Tags Aggressively',
										name: 'cleanTagsAggressively',
										type: 'boolean',
										default: false,
										description: 'When checked, strips additional formatting tags related to text spacing.'
									},
									{
										displayName: 'Translate Hyperlink Urls',
										name: 'translateHyperlinkUrls',
										type: 'boolean',
										default: false,
										description: 'When checked, exposes hidden hyperlinks for translation.'
									},
									{
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: true,
										description: 'Defines whether to split long texts into smaller text segments.'
									},
									{
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									}
								]
							},
							{
								displayName: 'Idml File Import Options',
								name: '_idmlFileImportOptions',
								values: [
									{
										displayName: 'Inline Hyperlink Text',
										name: 'inlineHyperlinkText',
										type: 'boolean',
										default: false,
										description: 'When checked, a hyperlink\'s text is extracted as part of the surrounding sentence so it can be translated in context, instead of appearing as a separate non-editable tag.\n\n__Note:__ Works only for files imported with the `idml8` parser.'
									},
									{
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: true,
										description: 'Defines whether to split long texts into smaller text segments.'
									},
									{
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									}
								]
							},
							{
								displayName: 'Html File Import Options',
								name: '_htmlFileUpdateOptions',
								values: [
									{
										displayName: 'Excluded Elements',
										name: 'excludedElements',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Specify CSS selectors for elements that should not be imported',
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
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: true,
										description: 'Defines whether to split long texts into smaller text segments.'
									},
									{
										displayName: 'Inline Tags',
										name: 'inlineTags',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Specify tags that should be considered inline',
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
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									}
								]
							},
							{
								displayName: 'Html with Front Matter File Import Options',
								name: '_fmHtmlFileUpdateOptions',
								values: [
									{
										displayName: 'Excluded Elements',
										name: 'excludedElements',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Specify CSS selectors for elements that should not be imported',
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
										displayName: 'Excluded Front Matter Elements',
										name: 'excludedFrontMatterElements',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Specify elements that should not be imported',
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
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: true,
										description: 'Defines whether to split long texts into smaller text segments.'
									},
									{
										displayName: 'Inline Tags',
										name: 'inlineTags',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Specify tags that should be considered inline',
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
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									}
								]
							},
							{
								displayName: 'MadCap Flare File Import Options',
								name: '_madCapFlareFileImportOptions',
								values: [
									{
										displayName: 'Excluded Elements',
										name: 'excludedElements',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'CSS selectors of the elements that are not imported. A MadCap element is selected by its name as written in the file, e.g. `MadCap:conditionalText`',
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
										displayName: 'Inline Tags',
										name: 'inlineTags',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Tags that are kept inside the string as inline tags, on top of the built-in ones (`MadCap:xref`, `MadCap:variable`, `MadCap:glossaryTerm`, `MadCap:toggler` and the inline HTML tags)',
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
										displayName: 'Hide Attribute Values',
										name: 'hideAttributeValues',
										type: 'boolean',
										default: true,
										description: 'If `true`, attribute values such as image sources and link targets are imported as hidden strings'
									},
									{
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: true,
										description: 'If `true`, long texts are split into smaller text segments'
									},
									{
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'ID of the storage with the SRX segmentation rules file. Get via [List Storages](#operation/api.storages.getMany).\n\nRead more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples)',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									}
								]
							},
							{
								displayName: 'Md File Import Options',
								name: '_mdFileImportOptions',
								values: [
									{
										displayName: 'Excluded Front Matter Elements',
										name: 'excludedFrontMatterElements',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Specify elements that should not be imported',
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
										displayName: 'Exclude Code Blocks',
										name: 'excludeCodeBlocks',
										type: 'boolean',
										default: false,
										description: 'Defines whether to import code blocks.'
									},
									{
										displayName: 'Inline Tags',
										name: 'inlineTags',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Specify tags that should be considered inline',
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
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: true,
										description: 'Defines whether to split long texts into smaller text segments.'
									},
									{
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n   Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									}
								]
							},
							{
								displayName: 'Mdx v1 File Import Options',
								name: '_mdxV1FileUpdateOptions',
								values: [
									{
										displayName: 'Excluded Front Matter Elements',
										name: 'excludedFrontMatterElements',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Specify elements that should not be imported',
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
										displayName: 'Exclude Code Blocks',
										name: 'excludeCodeBlocks',
										type: 'boolean',
										default: false,
										description: 'Defines whether to import code blocks.'
									},
									{
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: true,
										description: 'Defines whether to split long texts into smaller text segments.'
									},
									{
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									}
								]
							},
							{
								displayName: 'Mdx v2 File Import Options',
								name: '_mdxV2FileUpdateOptions',
								values: [
									{
										displayName: 'Excluded Front Matter Elements',
										name: 'excludedFrontMatterElements',
										type: 'fixedCollection',
										typeOptions: {
											multipleValues: true
										},
										default: {},
										description: 'Specify elements that should not be imported',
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
										displayName: 'Exclude Code Blocks',
										name: 'excludeCodeBlocks',
										type: 'boolean',
										default: false,
										description: 'Defines whether to import code blocks.'
									},
									{
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: true,
										description: 'Defines whether to split long texts into smaller text segments.'
									},
									{
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									}
								]
							},
							{
								displayName: 'Vdf File Import Options',
								name: '_vdfFileImportOptions',
								values: [
									{
										displayName: 'Convert Icu',
										name: 'convertIcu',
										type: 'boolean',
										default: true,
										description: 'Defines whether to convert placeholders to the ICU MessageFormat syntax.'
									},
									{
										displayName: 'Add Gender Argument',
										name: 'addGenderArgument',
										type: 'boolean',
										default: false,
										description: 'Defines whether to append _gender suffix to variable names when converting gender ICU to ICU MessageFormat.\n\n__Note:__ Can be enabled only when `convertIcu` is `true`.'
									}
								]
							},
							{
								displayName: 'Other Files Import Options',
								name: '_otherFilesImportOptions',
								values: [
									{
										displayName: 'Content Segmentation',
										name: 'contentSegmentation',
										type: 'boolean',
										default: false,
										description: 'Defines whether to split long texts into smaller text segments. Only for __xml__, __flsnp__, __docx__, __mif__, __idml__, __dita__, __android8__, __xliff13__, __xliff_two4__ files.\n\n__Note:__ When Content segmentation is enabled, the translation upload is handled by an experimental machine learning technology. To achieve the best results, we recommend uploading translation files with the same or as close as possible file structure as in source files.'
									},
									{
										displayName: 'Srx Storage Id',
										name: 'srxStorageId',
										type: 'options',
										default: '',
										description: 'Storage Identifier. Get via [List Storages](#operation/api.storages.getMany).\n\n  Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples).',
										typeOptions: {
											loadOptionsMethod: 'getStorages'
										}
									}
								]
							}
						]
					},
					{
						displayName: 'File Export Options',
						name: 'exportOptions',
						type: 'fixedCollection',
						default: {},
						description: undefined,
						options: [
							{
								displayName: 'General File Export Options',
								name: '_generalFileExportOptions',
								values: [
									{
										displayName: 'Export Pattern',
										name: 'exportPattern',
										type: 'string',
										default: '',
										description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
									}
								]
							},
							{
								displayName: 'Property File Export Options',
								name: '_propertyFileExportOptions',
								values: [
									{
										displayName: 'Export Pattern',
										name: 'exportPattern',
										type: 'string',
										default: '',
										description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
									},
									{
										displayName: 'Escape Quotes',
										name: 'escapeQuotes',
										type: 'options',
										default: '',
										description: 'Defines how single quotes are escaped in exported translations',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: '0',
												value: 0,
												description: 'Do not escape single quote'
											},
											{
												name: '1',
												value: 1,
												description: 'Escape single quote by another single quote'
											},
											{
												name: '2',
												value: 2,
												description: 'Escape single quote by a backslash'
											},
											{
												name: '3',
												value: 3,
												description: 'Escape single quote by another single quote only in strings containing variables (`{0}`)'
											}
										]
									},
									{
										displayName: 'Escape Special Characters',
										name: 'escapeSpecialCharacters',
										type: 'options',
										default: '',
										description: 'Defines whether any special characters (=, :, ! and #) should be escaped by backslash in exported translations. You can add escape_special_characters per-file option.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: '0',
												value: 0,
												description: 'Do not escape special characters'
											},
											{
												name: '1',
												value: 1,
												description: 'Escape special characters by a backslash'
											}
										]
									}
								]
							},
							{
								displayName: 'JavaScript File Export Options',
								name: '_javaScriptFileExportOptions',
								values: [
									{
										displayName: 'Export Pattern',
										name: 'exportPattern',
										type: 'string',
										default: '',
										description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
									},
									{
										displayName: 'Export Quotes',
										name: 'exportQuotes',
										type: 'options',
										default: '',
										description: 'Quotes the exported strings are enclosed in. Default is `single`',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'single',
												value: 'single',
												description: 'Output will be enclosed in single quotes'
											},
											{
												name: 'double',
												value: 'double',
												description: 'Output will be enclosed in double quotes'
											}
										]
									}
								]
							},
							{
								displayName: 'Md File Export Options',
								name: '_mdFileExportOptions',
								values: [
									{
										displayName: 'Export Pattern',
										name: 'exportPattern',
										type: 'string',
										default: '',
										description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
									},
									{
										displayName: 'Strong Marker',
										name: 'strongMarker',
										type: 'options',
										default: '',
										description: 'Marker to use for strong.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'asterisk',
												value: 'asterisk'
											},
											{
												name: 'underscore',
												value: 'underscore'
											}
										]
									},
									{
										displayName: 'Emphasis Marker',
										name: 'emphasisMarker',
										type: 'options',
										default: '',
										description: 'Marker to use for emphasis.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'asterisk',
												value: 'asterisk'
											},
											{
												name: 'underscore',
												value: 'underscore'
											}
										]
									},
									{
										displayName: 'Unordered List Bullet',
										name: 'unorderedListBullet',
										type: 'options',
										default: '',
										description: 'Marker to use for unordered list bullet.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'asterisks',
												value: 'asterisks'
											},
											{
												name: 'plus',
												value: 'plus'
											},
											{
												name: 'dash',
												value: 'dash'
											}
										]
									},
									{
										displayName: 'Table Column Width',
										name: 'tableColumnWidth',
										type: 'options',
										default: '',
										description: 'Table formatting.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'consolidate',
												value: 'consolidate'
											},
											{
												name: 'evenly_distribute_cells',
												value: 'evenly_distribute_cells'
											}
										]
									},
									{
										displayName: 'Front Matter Quotes',
										name: 'frontMatterQuotes',
										type: 'options',
										default: '',
										description: 'Export front matter values in quotes.',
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
												name: 'single',
												value: 'single'
											},
											{
												name: 'double',
												value: 'double'
											}
										]
									}
								]
							},
							{
								displayName: 'Mdx v1 File Export Options',
								name: '_mdxV1FileExportOptions',
								values: [
									{
										displayName: 'Export Pattern',
										name: 'exportPattern',
										type: 'string',
										default: '',
										description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
									},
									{
										displayName: 'Strong Marker',
										name: 'strongMarker',
										type: 'options',
										default: '',
										description: 'Marker to use for strong.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'asterisk',
												value: 'asterisk'
											},
											{
												name: 'underscore',
												value: 'underscore'
											}
										]
									},
									{
										displayName: 'Emphasis Marker',
										name: 'emphasisMarker',
										type: 'options',
										default: '',
										description: 'Marker to use for emphasis.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'asterisk',
												value: 'asterisk'
											},
											{
												name: 'underscore',
												value: 'underscore'
											}
										]
									},
									{
										displayName: 'Unordered List Bullet',
										name: 'unorderedListBullet',
										type: 'options',
										default: '',
										description: 'Marker to use for unordered list bullet.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'asterisks',
												value: 'asterisks'
											},
											{
												name: 'plus',
												value: 'plus'
											},
											{
												name: 'dash',
												value: 'dash'
											}
										]
									},
									{
										displayName: 'Table Column Width',
										name: 'tableColumnWidth',
										type: 'options',
										default: '',
										description: 'Table formatting.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'consolidate',
												value: 'consolidate'
											},
											{
												name: 'evenly_distribute_cells',
												value: 'evenly_distribute_cells'
											}
										]
									}
								]
							},
							{
								displayName: 'Mdx v2 File Export Options',
								name: '_mdxV2FileExportOptions',
								values: [
									{
										displayName: 'Export Pattern',
										name: 'exportPattern',
										type: 'string',
										default: '',
										description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
									},
									{
										displayName: 'Strong Marker',
										name: 'strongMarker',
										type: 'options',
										default: '',
										description: 'Marker to use for strong.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'asterisk',
												value: 'asterisk'
											},
											{
												name: 'underscore',
												value: 'underscore'
											}
										]
									},
									{
										displayName: 'Emphasis Marker',
										name: 'emphasisMarker',
										type: 'options',
										default: '',
										description: 'Marker to use for emphasis.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'asterisk',
												value: 'asterisk'
											},
											{
												name: 'underscore',
												value: 'underscore'
											}
										]
									},
									{
										displayName: 'Unordered List Bullet',
										name: 'unorderedListBullet',
										type: 'options',
										default: '',
										description: 'Marker to use for unordered list bullet.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'asterisks',
												value: 'asterisks'
											},
											{
												name: 'plus',
												value: 'plus'
											},
											{
												name: 'dash',
												value: 'dash'
											}
										]
									},
									{
										displayName: 'Table Column Width',
										name: 'tableColumnWidth',
										type: 'options',
										default: '',
										description: 'Table formatting.',
										options: [
											{
												name: '-',
												value: ''
											},
											{
												name: 'consolidate',
												value: 'consolidate'
											},
											{
												name: 'evenly_distribute_cells',
												value: 'evenly_distribute_cells'
											}
										]
									}
								]
							},
							{
								displayName: 'Docx File Export Options',
								name: '_docxFileExportOptions',
								values: [
									{
										displayName: 'Export Pattern',
										name: 'exportPattern',
										type: 'string',
										default: '',
										description: 'File export pattern. Defines file name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols'
									},
									{
										displayName: 'Allow Word Style Optimization',
										name: 'allowWordStyleOptimization',
										type: 'boolean',
										default: true,
										description: 'When checked, run properties in the exported document are minified against the style definitions instead of being kept verbatim.'
									},
									{
										displayName: 'Translate Excel Exclude Colors',
										name: 'translateExcelExcludeColors',
										type: 'boolean',
										default: false,
										description: 'When checked, excludes colored text runs inside a spreadsheet cell from translation.\n\n__Note:__ Applied when the file is parsed, even though it is set through `exportOptions`'
									}
								]
							}
						]
					},
					{
						displayName: 'Attach Label Ids',
						name: 'attachLabelIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getProjectLabelsMulti',
							loadOptionsDependsOn: [
								'projectId'
							]
						},
						default: [],
						description: 'Attach labels to updated strings. Get via [List Labels](#operation/api.projects.labels.getMany)'
					},
					{
						displayName: 'Detach Label Ids',
						name: 'detachLabelIds',
						type: 'multiOptions',
						typeOptions: {
							loadOptionsMethod: 'getProjectLabelsMulti',
							loadOptionsDependsOn: [
								'projectId'
							]
						},
						default: [],
						description: 'Detach labels from updated strings. Get via [List Labels](#operation/api.projects.labels.getMany)'
					},
					{
						displayName: 'Replace Modified Context',
						name: 'replaceModifiedContext',
						type: 'boolean',
						default: false,
						description: 'Enable to replace context, that have been modified in Crowdin.',
						placeholder: 'false'
					}
				]
			},
			{
				displayName: 'Restore File',
				name: '_restoreFile',
				values: [
					{
						displayName: 'Revision Id',
						name: 'revisionId',
						type: 'options',
						default: '',
						description: 'Revision Identifier. Get via [List File Revisions](#operation/api.projects.files.revisions.getMany)',
						required: true,
						typeOptions: {
							loadOptionsMethod: 'getFileRevisions',
							loadOptionsDependsOn: [
								'projectId',
								'fileId'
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
		displayName: 'Project Id',
		name: 'projectId',
		required: true,
		description: 'Project Identifier. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.delete'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.delete'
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
		displayName: 'Prefer',
		name: 'Prefer',
		description: '**[Recommended]** Set to `respond-async` (RFC 7240) to delete asynchronously. The endpoint then returns 202 with a delete operation to poll.',
		default: '',
		type: 'string',
		routing: {
			request: {
				headers: {
					Prefer: '={{ $value }}'
				}
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.delete'
				]
			}
		},
		placeholder: 'respond-async'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.patch'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.patch'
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
		displayName: 'Project Id',
		name: 'projectId',
		required: true,
		description: 'Project Identifier. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.jobs.get'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.jobs.get'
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
		displayName: 'Job Identifier',
		name: 'jobIdentifier',
		required: true,
		description: 'Delete operation identifier (UUID). Returned by the async DELETE (Prefer: respond-async).',
		default: '',
		type: 'string',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.jobs.get'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.preview.get'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.preview.get'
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
		displayName: 'Project Id',
		name: 'projectId',
		required: true,
		description: 'Project Identifier. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.download.get'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.download.get'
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
		displayName: 'Filter',
		name: 'filter',
		required: true,
		description: 'Search files by `name` or `title`',
		default: '',
		type: 'string',
		routing: {
			send: {
				type: 'query',
				property: 'filter',
				value: '={{ $value || undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.files.getMany'
				]
			}
		}
	},
	{
		displayName: 'Project Ids',
		name: 'projectIds',
		description: 'Project identifiers to search across. Get via [List Projects](#operation/api.projects.getMany). It can be one project or a list of comma-separated ones (max 50). Optional — omit to search all projects you can access in the organization.',
		default: [],
		type: 'multiOptions',
		routing: {
			send: {
				type: 'query',
				property: 'projectIds',
				value: '={{ $value.length ? $value.join(\',\') : undefined }}',
				propertyInDotNotation: false
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.files.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjectsMulti'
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
					'sourceFiles'
				],
				operation: [
					'api.files.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.revisions.getMany'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.revisions.getMany'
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
		displayName: 'User Id',
		name: 'userId',
		description: 'User Identifier. Get via [List Users](#operation/api.users.getMany)',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.revisions.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.revisions.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.revisions.get'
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
		required: true,
		description: 'File Identifier. Get via [List Files](#operation/api.projects.files.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.revisions.get'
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
		displayName: 'Revision Id',
		name: 'revisionId',
		required: true,
		description: 'Revision Identifier. Get via [List File Revisions](#operation/api.projects.files.revisions.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.files.revisions.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getFileRevisions',
			loadOptionsDependsOn: [
				'projectId',
				'fileId'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.getMany'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Branch Id',
		name: 'branchId',
		description: 'Filter builds by `branchId`',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.post'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Branch Id',
		name: 'branchId',
		type: 'options',
		default: '',
		description: 'Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany)',
		routing: {
			send: {
				property: 'branchId',
				propertyInDotNotation: false,
				type: 'body',
				value: '={{ typeof $value === \'number\' ? $value : undefined }}'
			}
		},
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.post'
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
		displayName: 'Project Id',
		name: 'projectId',
		required: true,
		description: 'Project Identifier. Get via [List Projects](#operation/api.projects.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Build Id',
		name: 'buildId',
		required: true,
		description: 'Project Reviewed Source Files Build Identifier. Get via [List Reviewed Source Files Builds](#operation/api.projects.strings.reviewed-builds.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.get'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjectReviewedBuilds',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.download.download'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjects'
		}
	},
	{
		displayName: 'Build Id',
		name: 'buildId',
		required: true,
		description: 'Project Reviewed Source Files Build Identifier. Get via [List Reviewed Source Files Builds](#operation/api.projects.strings.reviewed-builds.getMany)',
		default: '',
		type: 'options',
		displayOptions: {
			show: {
				resource: [
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.download.download'
				]
			}
		},
		typeOptions: {
			loadOptionsMethod: 'getProjectReviewedBuilds',
			loadOptionsDependsOn: [
				'projectId'
			]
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
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.patch'
				]
			}
		},
		options: [
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Branch name\n\n__Note:__ Can\'t contain `\\ / : * ? " < > |` symbols',
				placeholder: 'develop-master'
			},
			{
				displayName: 'Title',
				name: 'title',
				type: 'string',
				default: '',
				description: 'Use to provide more details for translators. Title is available in UI only',
				placeholder: 'Master branch'
			},
			{
				displayName: 'Export Pattern',
				name: 'exportPattern',
				type: 'string',
				default: '',
				description: 'Branch export pattern. Defines branch name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols',
				placeholder: '%three_letters_code%'
			},
			{
				displayName: 'Priority',
				name: 'priority',
				type: 'options',
				default: '',
				description: 'Defines priority level for each branch',
				options: [
					{
						name: '-',
						value: ''
					},
					{
						name: 'low',
						value: 'low'
					},
					{
						name: 'normal',
						value: 'normal'
					},
					{
						name: 'high',
						value: 'high'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.patch'
				]
			}
		},
		options: [
			{
				displayName: 'Branch Id',
				name: 'branchId',
				type: 'options',
				default: '',
				description: 'Branch identifier. Get via [List Branches](#operation/api.projects.branches.getMany)\n\n__Note:__ Can\'t be used with `directoryId` in same request',
				typeOptions: {
					loadOptionsMethod: 'getBranches',
					loadOptionsDependsOn: [
						'projectId'
					]
				}
			},
			{
				displayName: 'Directory Id',
				name: 'directoryId',
				type: 'options',
				default: '',
				description: 'Parent Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany)\n\n__Note:__ Can\'t be used with `branchId` in same request',
				typeOptions: {
					loadOptionsMethod: 'getProjectDirectories',
					loadOptionsDependsOn: [
						'projectId'
					]
				}
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Directory name\n\n__Note:__ Can\'t contain `\\ / : * ? " < > |` symbols',
				placeholder: 'main'
			},
			{
				displayName: 'Title',
				name: 'title',
				type: 'string',
				default: '',
				description: 'Use to provide more details for translators. Title is available in UI only',
				placeholder: '<Description materials>'
			},
			{
				displayName: 'Export Pattern',
				name: 'exportPattern',
				type: 'string',
				default: '',
				description: 'Directory export pattern. Defines directory name and path in resulting translations bundle\n\n__Note:__ Can\'t contain `: * ? " < > |` symbols',
				placeholder: '/localization/%locale%/%file_name%'
			},
			{
				displayName: 'Priority',
				name: 'priority',
				type: 'options',
				default: '',
				description: 'Defines priority level for each branch',
				options: [
					{
						name: '-',
						value: ''
					},
					{
						name: 'low',
						value: 'low'
					},
					{
						name: 'normal',
						value: 'normal'
					},
					{
						name: 'high',
						value: 'high'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.patch'
				]
			}
		},
		options: [
			{
				displayName: 'Branch Id',
				name: 'branchId',
				type: 'options',
				default: '',
				description: 'Branch Identifier — defines branch to which file will be added. Get via [List Branches](#operation/api.projects.branches.getMany)\n\n__Note:__ Can\'t be used with `directoryId` in same request',
				typeOptions: {
					loadOptionsMethod: 'getBranches',
					loadOptionsDependsOn: [
						'projectId'
					]
				}
			},
			{
				displayName: 'Directory Id',
				name: 'directoryId',
				type: 'options',
				default: '',
				description: 'Directory Identifier — defines directory to which file will be added. Get via [List Directories](#operation/api.projects.directories.getMany)\n\n__Note:__ Can\'t be used with `branchId` in same request',
				typeOptions: {
					loadOptionsMethod: 'getProjectDirectories',
					loadOptionsDependsOn: [
						'projectId'
					]
				}
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'File name\n\n__Note:__ Can\'t contain `\\ / : * ? " < > |` symbols.\n *\n * `ZIP` files are not allowed.',
				placeholder: 'umbrella_app.xliff'
			},
			{
				displayName: 'Title',
				name: 'title',
				type: 'string',
				default: '',
				description: 'Use to provide more details for translators. Title is available in UI only',
				placeholder: 'source_app_info'
			},
			{
				displayName: 'Context',
				name: 'context',
				type: 'string',
				default: '',
				description: 'Use to provide context about whole file',
				placeholder: 'Additional context valuable for translators'
			},
			{
				displayName: 'Priority',
				name: 'priority',
				type: 'string',
				default: '',
				description: 'Value for /priority',
				placeholder: 'normal'
			},
			{
				displayName: 'Excluded Target Languages',
				name: 'excludedTargetLanguages',
				type: 'multiOptions',
				default: [],
				description: 'Set Target Languages the file should not be translated into. Do not use this option if the file should be available for all project languages.',
				typeOptions: {
					loadOptionsMethod: 'getLanguagesMulti'
				}
			},
			{
				displayName: 'Attach Label Ids',
				name: 'attachLabelIds',
				type: 'multiOptions',
				default: [],
				description: 'Attach labels to strings. Get via [List Labels](#operation/api.projects.labels.getMany)',
				typeOptions: {
					loadOptionsMethod: 'getProjectLabelsMulti',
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.references.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.branches.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.branches.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.directories.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.directories.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.files.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.files.revisions.getMany'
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
					'sourceFiles'
				],
				operation: [
					'api.projects.strings.reviewed-builds.getMany'
				]
			}
		}
	}
];
