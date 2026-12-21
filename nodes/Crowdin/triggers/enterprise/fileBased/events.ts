// Auto-generated - do not edit manually

export interface WebhookEvent {
	name: string;
	value: string;
	description?: string;
}

/** Organization-level events (no project required) */
export const ORGANIZATION_LEVEL_EVENTS: string[] = ['group.created', 'group.deleted', 'project.created', 'project.deleted', 'workflowTemplate.created', 'workflowTemplate.updated', 'workflowTemplate.deleted'];

/** Organization-level events with display names */
export const ORGANIZATION_EVENTS: WebhookEvent[] = [
	{
		name: '[Organization] Group Created',
		value: 'group.created',
	},
	{
		name: '[Organization] Group Deleted',
		value: 'group.deleted',
	},
	{
		name: '[Organization] Project Created',
		value: 'project.created',
	},
	{
		name: '[Organization] Project Deleted',
		value: 'project.deleted',
	},
	{
		name: '[Organization] Workflow Template Created',
		value: 'workflowTemplate.created',
	},
	{
		name: '[Organization] Workflow Template Updated',
		value: 'workflowTemplate.updated',
	},
	{
		name: '[Organization] Workflow Template Deleted',
		value: 'workflowTemplate.deleted',
	}
];

/** Project-level events with display names */
export const PROJECT_EVENTS: WebhookEvent[] = [
	{
		name: 'File Added',
		value: 'file.added',
		description: 'Project file is added',
	},
	{
		name: 'File Updated',
		value: 'file.updated',
		description: 'Project file is updated',
	},
	{
		name: 'File Reverted',
		value: 'file.reverted',
		description: 'Project file is reverted',
	},
	{
		name: 'File Deleted',
		value: 'file.deleted',
		description: 'Project file is deleted',
	},
	{
		name: 'File Qa Finished',
		value: 'file.qa.finished',
		description: 'Project file QA check is finished',
	},
	{
		name: 'File Translated',
		value: 'file.translated',
		description: 'Project file is fully translated',
	},
	{
		name: 'File Approved',
		value: 'file.approved',
		description: 'Project file is fully reviewed',
	},
	{
		name: 'Project Translated',
		value: 'project.translated',
		description: 'All strings in project are translated',
	},
	{
		name: 'Project Approved',
		value: 'project.approved',
		description: 'All strings in project are approved',
	},
	{
		name: 'Project Qa Finished',
		value: 'project.qa.finished',
		description: 'All strings in project QA check are finished',
	},
	{
		name: 'Project Built',
		value: 'project.built',
		description: 'Project are successfully built',
	},
	{
		name: 'Pre Translation Completed',
		value: 'preTranslation.completed',
		description: 'Auto-Translation finishes, fails or is canceled',
	},
	{
		name: 'Translation Updated',
		value: 'translation.updated',
		description: 'Final translation of string is updated (using Replace in suggestions feature)',
	},
	{
		name: 'String Added',
		value: 'string.added',
		description: 'Source string is added',
	},
	{
		name: 'String Updated',
		value: 'string.updated',
		description: 'Source string is updated',
	},
	{
		name: 'String Deleted',
		value: 'string.deleted',
		description: 'Source string is deleted',
	},
	{
		name: 'String Labels Assigned',
		value: 'string.labelsAssigned',
		description: 'Labels are assigned to source string',
	},
	{
		name: 'String Labels Unassigned',
		value: 'string.labelsUnassigned',
		description: 'Labels are unassigned from source string',
	},
	{
		name: 'Label Created',
		value: 'label.created',
		description: 'Label is created',
	},
	{
		name: 'Label Updated',
		value: 'label.updated',
		description: 'Label is updated',
	},
	{
		name: 'Label Deleted',
		value: 'label.deleted',
		description: 'Label is deleted',
	},
	{
		name: 'String Comment Created',
		value: 'stringComment.created',
		description: 'String comment/issue is added',
	},
	{
		name: 'String Comment Updated',
		value: 'stringComment.updated',
		description: 'String comment/issue is updated',
	},
	{
		name: 'String Comment Deleted',
		value: 'stringComment.deleted',
		description: 'String comment/issue is deleted',
	},
	{
		name: 'String Comment Restored',
		value: 'stringComment.restored',
		description: 'String comment/issue is restored',
	},
	{
		name: 'Suggestion Added',
		value: 'suggestion.added',
		description: 'One of source strings is translated',
	},
	{
		name: 'Suggestion Updated',
		value: 'suggestion.updated',
		description: 'Translation for source string is updated (using Replace in suggestions feature)',
	},
	{
		name: 'Suggestion Deleted',
		value: 'suggestion.deleted',
		description: 'One of translations is deleted',
	},
	{
		name: 'Suggestion Approved',
		value: 'suggestion.approved',
		description: 'Translation for string is approved',
	},
	{
		name: 'Suggestion Disapproved',
		value: 'suggestion.disapproved',
		description: 'Approval for previously added translation is removed',
	},
	{
		name: 'Task Added',
		value: 'task.added',
		description: 'Task is added',
	},
	{
		name: 'Task Status Changed',
		value: 'task.statusChanged',
		description: 'Task status was changed',
	},
	{
		name: 'Task Updated',
		value: 'task.updated',
		description: 'Task is updated',
	},
	{
		name: 'Task Deleted',
		value: 'task.deleted',
		description: 'Task is deleted',
	}
];

/** All events combined for trigger node options */
export const ALL_EVENTS: WebhookEvent[] = [...ORGANIZATION_EVENTS, ...PROJECT_EVENTS];
