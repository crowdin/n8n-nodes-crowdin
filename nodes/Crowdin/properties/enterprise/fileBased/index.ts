// Auto-generated - do not edit manually

import type { INodeProperties } from 'n8n-workflow';
import { projectsAndGroupsProperties } from './projectsAndGroups';
import { storageProperties } from './storage';
import { sourceFilesProperties } from './sourceFiles';
import { sourceStringsProperties } from './sourceStrings';
import { translationsProperties } from './translations';
import { stringAssetTranslationsProperties } from './stringAssetTranslations';
import { stringCorrectionsProperties } from './stringCorrections';
import { translationStatusProperties } from './translationStatus';
import { distributionsProperties } from './distributions';
import { workflowsProperties } from './workflows';
import { reportsProperties } from './reports';
import { tasksProperties } from './tasks';
import { stringAssetCommentsProperties } from './stringAssetComments';
import { translationMemoryProperties } from './translationMemory';
import { glossariesProperties } from './glossaries';
import { styleGuidesProperties } from './styleGuides';
import { machineTranslationEnginesProperties } from './machineTranslationEngines';
import { screenshotsProperties } from './screenshots';
import { referencesProperties } from './references';
import { labelsProperties } from './labels';
import { fieldsProperties } from './fields';
import { dictionariesProperties } from './dictionaries';
import { customSpellcheckersProperties } from './customSpellcheckers';
import { placeholdersProperties } from './placeholders';
import { usersProperties } from './users';
import { teamsProperties } from './teams';
import { vendorsProperties } from './vendors';
import { clientsProperties } from './clients';
import { organizationProperties } from './organization';
import { billingProperties } from './billing';
import { notificationsProperties } from './notifications';
import { aiProperties } from './ai';
import { languagesProperties } from './languages';
import { webhooksProperties } from './webhooks';
import { organizationWebhooksProperties } from './organizationWebhooks';
import { applicationsProperties } from './applications';
import { oAuthClientsProperties } from './oAuthClients';
import { integrationsProperties } from './integrations';
import { advisorProperties } from './advisor';
import { externalQaChecksProperties } from './externalQaChecks';
import { securityLogsProperties } from './securityLogs';
import { auditLogsProperties } from './auditLogs';

const resourceProperty: INodeProperties = {
	displayName: 'Resource',
	name: 'resource',
	type: 'options',
	noDataExpression: true,
	options: [
		{
			name: 'Projects and Groups',
			value: 'projectsAndGroups',
			description: '\nGroups allow you to organize your projects based on specific characteristics. Using projects, you can keep your source files sorted.\n\nUse API to manage projects and groups, change their settings, or remove them from organization if required.\n'
		},
		{
			name: 'Storage',
			value: 'storage',
			description: '\nStorage is a separate container for each file. You need to use _Add Storage_ method before adding files to your projects via API. Files that should be uploaded into storage include files for localization, screenshots, Glossaries, and Translation Memories.\n\n_Storage id_ is the identifier of the file uploaded to the Storage.\n\n__Note:__ Files uploaded to the storage are kept during the next 24 hours.\n'
		},
		{
			name: 'Source Files',
			value: 'sourceFiles',
			description: '\nSource files are resources for translation. You can keep files structure using folders or manage different versions of the content via branches.\n\nUse API to keep the source files up to date, check on file revisions, and manage project branches. Before adding source files to the project, upload each file to the Storage first.\n\n__Note:__ If you use branches, make sure your master branch is the first one you integrate with Crowdin.\n'
		},
		{
			name: 'Source Strings',
			value: 'sourceStrings',
			description: '\nSource strings are the text units for translation. Instead of modifying source files, you can manage source strings one by one.\n\nUse API to add, edit, or delete some specific strings in the source-based and file-based projects (available only for the following file formats: CSV, RESX, JSON, Android XML, iOS strings, PROPERTIES, XLIFF).\n'
		},
		{
			name: 'Translations',
			value: 'translations',
			description: '\nTranslators can work with entirely untranslated project or you can auto-translate the files to ease the translations process.\n\nUse API to auto-translate files via Machine Translation (MT) or Translation Memory (TM), upload your existing translations, and download translations correspondingly. Auto-translate and build are [asynchronous operations](#section/Introduction/Asynchronous-Operations) and shall be completed with sequence of API methods.\n\n__Note:__ If there are no new translations or changes in build parameters, Crowdin will return the current build for such requests.\n'
		},
		{
			name: 'String/Asset Translations',
			value: 'stringAssetTranslations',
			description: 'Use API to add or remove strings/asset translations, approvals, and votes.'
		},
		{
			name: 'String Corrections',
			value: 'stringCorrections',
			description: 'Use API to add or remove string corrections.'
		},
		{
			name: 'Translation Status',
			value: 'translationStatus',
			description: '\nStatus represents the general localization progress on both translations and proofreading.\n\nUse API to check translation and proofreading progress on different levels: file, language, branch, directory.\n'
		},
		{
			name: 'Distributions',
			value: 'distributions',
			description: '\nDistributions allow you to deliver translated content to your applications Over-The-Air (OTA).\n\nUse API to manage distributions and release them so that the latest translations become available to your users.\n'
		},
		{
			name: 'Workflows',
			value: 'workflows',
			description: '\nWorkflows are the sequences of steps that content in your project should go through (e.g. auto-translation, translation, proofreading). You can use a default template or create the one that works best for you and assign it to the needed projects.\n\nUse API to get the workflow of a project with all its steps and the connections between them, to list the steps of a project workflow and the strings on them, and to get the workflow templates available in your organization.\n'
		},
		{
			name: 'Reports',
			value: 'reports',
			description: '\nReports help to estimate costs, calculate translation costs, and identify the top members.\n\nUse API to generate Cost Estimate, Translation Cost, and Top Members reports. You can then export reports in .xlsx or .csv file formats. Report generation is an [asynchronous operation](#section/Introduction/Asynchronous-Operations) and shall be completed with a sequence of API methods.\n'
		},
		{
			name: 'Tasks',
			value: 'tasks',
			description: '\nCreate and assign tasks to get files translated or proofread by specific people. You can set the due dates, split words between people, and receive notifications about the changes and updates on tasks. Tasks are project-specific, so you’ll have to create them within a project.\n\nUse API to create, modify, and delete specific tasks.\n'
		},
		{
			name: 'String/Asset Comments',
			value: 'stringAssetComments',
			description: 'Use API to list, add, edit or remove string/asset comments.'
		},
		{
			name: 'Translation Memory',
			value: 'translationMemory',
			description: '\nTranslation Memory (TM) is a vault of translations that were previously made in other projects. Those translations can be reused to speed up the translation process. Every translation made in the project is automatically added to the project Translation Memory.\n\nUse API to create, upload, download, or remove specific TM. Translation Memory export and import are [asynchronous operations](#section/Introduction/Asynchronous-Operations) and shall be completed with sequence of API methods.\n'
		},
		{
			name: 'Glossaries',
			value: 'glossaries',
			description: '\nGlossaries help to explain some specific terms or the ones often used in the project so that they can be properly and consistently translated.\n\nUse API to manage glossaries or specific terms. Glossary export and import are [asynchronous operations](#section/Introduction/Asynchronous-Operations) and shall be completed with sequence of API methods.\n'
		},
		{
			name: 'Style Guides',
			value: 'styleGuides',
			description: '\nStyle Guides help to provide additional context for the translators.\n\nUse API to manage style guides.\n'
		},
		{
			name: 'Machine Translation Engines',
			value: 'machineTranslationEngines',
			description: '\nMachine Translation Engines (MTE) are the sources for auto-translations. You can currently connect Google Translate, Microsoft Translator, Crowdin Translate, DeepL Pro and Amazon Translate engines.\n\nUse API to add, update, and delete specific MTE.\n'
		},
		{
			name: 'Screenshots',
			value: 'screenshots',
			description: '\nScreenshots provide translators with additional context for the source strings. Screenshot tags allow specifying which source strings are displayed on each screenshot.\n\nUse API to manage screenshots and their tags.\n'
		},
		{
			name: 'References',
			value: 'references',
			description: '\nReferences are files and web links that give translators context for the strings of the files, directories, and branches they are attached to.\n\nUse API to manage references, attach them to files, directories, and branches, and get their files.\n'
		},
		{
			name: 'Labels',
			value: 'labels',
			description: '\nLabels help you organize and group strings in your project.\n\nUse API to manage labels and to assign them to strings and screenshots.\n'
		},
		{
			name: 'Fields',
			value: 'fields',
			description: '\nFields are the custom attributes that store additional data for projects, users, tasks, files, translations, and strings.\n\nUse API to create, modify, and delete specific fields.\n'
		},
		{
			name: 'Dictionaries',
			value: 'dictionaries',
			description: '\nDictionaries allow you to create a storage of words that should be skipped by the spell checker.\n\nUse API to get the list of organization dictionaries and to edit a specific dictionary.\n'
		},
		{
			name: 'Custom Spellcheckers',
			value: 'customSpellcheckers',
			description: '\nCustom Spellcheckers extend the built-in spell checking functionality.\n\nUse API to get the list of custom spellcheckers available in your organization and to check the details of a specific custom spellchecker.\n'
		},
		{
			name: 'Placeholders',
			value: 'placeholders',
			description: '\nPlaceholders are the parts of a string that carry a value instead of text — format specifiers, variables, and template constructs. Crowdin ships a fixed set of them, the system placeholders, and recognizes each one per project.\n\nUse API to get the system placeholders of a project and to turn them on or off.\n\nThe unified placeholder Crowdin writes when a project unifies placeholders — `[%s]` — is not on this list. It is governed by the `unifiedPlaceholders` QA check category of the project, not by a placeholder setting.\n\nSeveral of these placeholders match the same construct, so turning one off is not always enough on its own: a construct stays recognized — by the QA checks as well as the Editor — while any placeholder that matches it is still on. To stop a construct being reported, turn off every placeholder that matches it. The Editor is stricter still: it drops a construct only once nothing that stays could claim part of it.\n\nMachine Translation and Translation Memory always recognize every placeholder, whatever a project sets.\n\nSystem placeholder keys, and the syntax or file format each one comes from:\n\n- `wrappedAmpersand` — ampersand-wrapped variables; lowercase letters and underscores only between the ampersands (e.g. `&user_name&`)\n- `appleStringsdictPlural` — Apple plural variables in `.stringsdict` files and String Catalogs (e.g. `%1$#@variable@`)\n- `dollarInsideBraces` — `{$name}` variables in Smarty and PHP templates (e.g. `{$shop_name}`)\n- `dollarOutsideBraces` — `${name}` interpolation in JavaScript, Java EL, Gradle, and shell (e.g. `${user.name}`)\n- `wrappedColon` — colon-wrapped variables; needs a colon on both sides, so the single-colon Laravel `:name` is not covered (e.g. `:placeholder:`)\n- `wrappedDollar` — dollar-wrapped variables, used by Visual Studio templates (e.g. `$placeholder$`)\n- `dollarParentheses` — `$(name)` variables in MSBuild, Xcode build settings, and Make (e.g. `$(user_name)`)\n- `i18nextNesting` — i18next nesting: keys that reference other keys (e.g. `$t(common.nesting)`)\n- `i18nextLegacy` — i18next interpolation before v4 (e.g. `__count__`)\n- `rubyInterpolation` — Ruby-style interpolation in Ruby, Jakarta EL, and Thymeleaf (e.g. `#{value}`)\n- `mailchimpMergeTag` — Mailchimp merge tags in email campaigns (e.g. `*|Model.FullName|*`)\n- `swiftInterpolation` — Swift string interpolation in source strings (e.g. `\\(apples)`)\n- `bracesTriple` — Handlebars triple braces, the output that is not escaped (e.g. `{{{title}}}`)\n- `bracesDouble` — double braces in Mustache, Handlebars, Angular, and Vue (e.g. `{{name}}`)\n- `bracesSingle` — single braces in Python `str.format`, ICU, and Vue I18n (e.g. `{name}`)\n- `bracesDoubleFormatted` — i18next values with a format applied (e.g. `{{date, MM/DD/YYYY}}`, `{{text, uppercase}}`)\n- `dateTimePattern` — a date or time built from several `strftime` parts (e.g. `%Y-%m-%d`, `%H:%i:%s`)\n- `appleStringCatalogNamed` — Apple String Catalog substitutions (e.g. `%(name)@`)\n- `printfSpecifier` — C-style format specifiers in C, PHP, Java, Objective-C, and Android, plus the numbered form of Qt `tr()` (e.g. `%s`, `%1$d`, `%1`)\n- `pythonPercentFormat` — named specifiers in Python and gettext (e.g. `%(count)d`, `%(placeholder)s`)\n- `railsI18n` — Rails i18n values in Ruby on Rails and Vue I18n, and double braces holding a path in Mustache, Liquid, and Rails templates (e.g. `%{count}`, `{{ name.first }}`)\n- `javaMessageFormat` — Java MessageFormat in Java properties files and resource bundles (e.g. `{0}`, `{0,number,integer}`)\n- `dotNetCompositeFormat` — composite formatting in .NET and C# format strings (e.g. `{0}`, `{0,10:f}`)\n- `twig` — Twig tags and statements, the template logic rather than the text (e.g. `{{ data() }}`, `{% endif %}`)\n- `phpInterpolation` — PHP variables in source strings, bare or braced (e.g. `$variable`, `{$user->name}`)\n- `freemarkerDirective` — FreeMarker tags in `.ftl` templates (e.g. `<#if condition>`, `<#include /common/copyright.ftl>`)\n- `wrappedPercent` — percent-wrapped variables in Symfony and Windows environment variables (e.g. `%invitation_url%`)\n- `dateTimeSpecifier` — a single `strftime` date or time component (e.g. `%d`)\n'
		},
		{
			name: 'Users',
			value: 'users',
			description: '\nUsers are the members of your organization with the defined access levels (e.g. manager, admin, contributor).\n\nUse API to get the list of organization users and to check the information on a specific user.\n'
		},
		{
			name: 'Teams',
			value: 'teams',
			description: 'Organization teams'
		},
		{
			name: 'Vendors',
			value: 'vendors',
			description: '\nVendors are the organizations that provide professional translation services. To assign a Vendor to a project workflow you should invite an existing Organization to be a Vendor for you.\n\nUse API to get the list of the Vendors you already invited to your organization.\n'
		},
		{
			name: 'Clients',
			value: 'clients',
			description: '\nClients are the organizations that order professional translation services from Vendors. Clients can invite an existing organization to become a Vendor for them.\n\nUse the API to get a list of the Clients you already cooperate with as a Vendor.\n'
		},
		{
			name: 'Organization',
			value: 'organization',
			description: 'Use API to get details about your organization and its authentication settings.'
		},
		{
			name: 'Billing',
			value: 'billing',
			description: '\nBilling covers the subscription of your organization, its payments, and the spending of Crowdin Credits and Content Delivery.\n\nUse API to check the subscription, the plan quotas, and the Crowdin Credits balance, list payments, get the Crowdin Credits and Content Delivery usage, and manage the billing settings. Changing the plan, managing application subscriptions, and viewing the Content Delivery statistics of a single distribution are available only in the organization settings.\n\n__Note:__ Available for organization admins only.\n'
		},
		{
			name: 'Notifications',
			value: 'notifications',
			description: 'Use API to send custom notifications to organization or project members.'
		},
		{
			name: 'AI',
			value: 'ai',
			description: '\nAI features help you translate content and perform other localization tasks using the configured AI providers.\n\nUse API to manage AI providers, prompts, settings, and custom placeholders, to run AI-powered translations, and to generate AI reports.\n'
		},
		{
			name: 'Languages',
			value: 'languages',
			description: '\nCrowdin Enterprise supports more than 300 world languages and custom languages created in the system.\n\nUse API to get the list of all supported languages and retrieve additional details (e.g. text direction, internal code) on specific language.\n'
		},
		{
			name: 'Webhooks',
			value: 'webhooks',
			description: '\nWebhooks allow you to collect information about events that happen in your Crowdin Enterprise projects. You can select the request type, content type, and add a custom payload, which allows you to create integrations with other systems on your own.\n\nYou can configure webhooks for the following events:\n * project file is fully translated\n * project file is fully reviewed\n * project file is fully QA checked\n * all strings in project are translated\n * all strings in project are reviewed\n * all strings in project QA check are finished\n * final translation of string is updated (using Replace in suggestions feature)\n * source string is added\n * source string is updated\n * source string is deleted\n * source string is translated\n * translation for source string is updated (using Replace in suggestions feature)\n * one of translations is deleted\n * translation for string is approved\n * approval for previously added translation is removed\n\nUse API to create, modify, and delete specific webhooks.\n'
		},
		{
			name: 'Organization Webhooks',
			value: 'organizationWebhooks',
			description: '\nWebhooks allow you to collect information about events that happen in your Crowdin Enterprise organization. You can select the request type, content type, and add a custom payload, which allows you to create integrations with other systems on your own.\n\nYou can configure webhooks for the following events:\n * group is created\n * group is deleted\n * project is created\n * project is deleted\n\nUse API to create, modify, and delete specific webhooks.\n'
		},
		{
			name: 'Applications',
			value: 'applications',
			description: '\nCrowdin Apps are web applications that can be integrated with Crowdin to extend its functionality.\n\nUse the API to manage the necessary app data.\n'
		},
		{
			name: 'OAuth Clients',
			value: 'oAuthClients',
			description: '\nOAuth clients identify the applications and integrations that call the Crowdin API on behalf of users.\n\nUse the API to register OAuth clients, for example when deploying a Crowdin app, and to view them.\n'
		},
		{
			name: 'Integrations',
			value: 'integrations',
			description: '\nIntegration applications provide synchronization between Crowdin and external content management systems.\n\nUse the API to manage integration files, jobs, settings, and authentication.\n'
		},
		{
			name: 'Advisor',
			value: 'advisor',
			description: '\nAdvisor checks your project setup and content and provides insights with recommendations for improving your localization workflow. Installed applications can extend Advisor with their own checks.\n\nUse API to manage advisor insights and to run advisor checks.\n'
		},
		{
			name: 'External QA Checks',
			value: 'externalQaChecks',
			description: '\nExternal QA Checks are the tools that help to ensure the quality of the translations.\n\nYou can install an application with External QA Check module to your organization and extend basic functionality with additional checks.\n'
		},
		{
			name: 'Security Logs',
			value: 'securityLogs',
			description: '\nSecurity logs keep track of security-related activities within your organization (e.g. login, password change).\n\nUse API to get the list of organization or user security logs and to check the details of a specific security log record.\n'
		},
		{
			name: 'Audit Logs',
			value: 'auditLogs',
			description: '\nThe audit log keeps track of the changes made in your organization through the API and the web interface: who made a change, when, and with which request.\n\nUse API to get the list of audit log records and to export them to a CSV or JSON file.\n'
		}
	],
	default: 'projectsAndGroups'
};

export const properties: INodeProperties[] = [
	resourceProperty,
	...projectsAndGroupsProperties,
	...storageProperties,
	...sourceFilesProperties,
	...sourceStringsProperties,
	...translationsProperties,
	...stringAssetTranslationsProperties,
	...stringCorrectionsProperties,
	...translationStatusProperties,
	...distributionsProperties,
	...workflowsProperties,
	...reportsProperties,
	...tasksProperties,
	...stringAssetCommentsProperties,
	...translationMemoryProperties,
	...glossariesProperties,
	...styleGuidesProperties,
	...machineTranslationEnginesProperties,
	...screenshotsProperties,
	...referencesProperties,
	...labelsProperties,
	...fieldsProperties,
	...dictionariesProperties,
	...customSpellcheckersProperties,
	...placeholdersProperties,
	...usersProperties,
	...teamsProperties,
	...vendorsProperties,
	...clientsProperties,
	...organizationProperties,
	...billingProperties,
	...notificationsProperties,
	...aiProperties,
	...languagesProperties,
	...webhooksProperties,
	...organizationWebhooksProperties,
	...applicationsProperties,
	...oAuthClientsProperties,
	...integrationsProperties,
	...advisorProperties,
	...externalQaChecksProperties,
	...securityLogsProperties,
	...auditLogsProperties,
];
