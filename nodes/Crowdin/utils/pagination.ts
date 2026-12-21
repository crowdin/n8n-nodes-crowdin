import type {
	DeclarativeRestApiSettings,
	IDataObject,
	IExecutePaginationFunctions,
	INodeExecutionData,
} from 'n8n-workflow';

const CURSOR_PAGE_SIZE = 500;

interface CursorPage {
	data?: IDataObject[];
	pagination?: {
		hasNextPage?: boolean;
		endCursor?: string | null;
	};
}

export async function cursorPagination(
	this: IExecutePaginationFunctions,
	requestOptions: DeclarativeRestApiSettings.ResultOptions,
): Promise<INodeExecutionData[]> {
	const items: INodeExecutionData[] = [];
	const filters = requestOptions.options.qs;
	let after: string | null | undefined;

	do {
		requestOptions.options.qs = after
			? { ...filters, limit: CURSOR_PAGE_SIZE, after }
			: { ...filters, limit: CURSOR_PAGE_SIZE, pagination: 'cursor' };

		const [response] = await this.makeRoutingRequest(requestOptions);
		const page = (response?.json ?? {}) as CursorPage;

		items.push(...(page.data ?? []).map((json) => ({ json })));
		after = page.pagination?.hasNextPage ? page.pagination.endCursor : undefined;
	} while (after);

	return items;
}
