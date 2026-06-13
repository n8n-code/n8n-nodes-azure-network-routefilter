import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureNetworkRoutefilterApi implements ICredentialType {
        name = 'N8nDevAzureNetworkRoutefilterApi';

        displayName = 'Azure Network Routefilter API';

        icon: Icon = { light: 'file:../nodes/AzureNetworkRoutefilter/azure-network-routefilter.png', dark: 'file:../nodes/AzureNetworkRoutefilter/azure-network-routefilter.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Network Routefilter API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
