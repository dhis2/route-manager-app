import { useConfig } from '@dhis2/app-runtime'
import i18n from '@dhis2/d2-i18n'
import { InputField, SingleSelectField, SingleSelectOption } from '@dhis2/ui'
import React from 'react'
import { AuthScheme, RouteAuthConfig } from '../../types/RouteInfo'
import NameValuePairsAdmin from './NameValuePairsAdmin'
import styles from './RouteAuthAdmin.module.css'

type RouteAuthAdminProps = {
    authConfig: Partial<RouteAuthConfig>
    updateAuthConfig: (update: Partial<RouteAuthConfig>) => void
}

const RouteAuthAdmin: React.FC<RouteAuthAdminProps> = ({
    authConfig = {} as Partial<RouteAuthConfig>,
    updateAuthConfig,
}) => {
    const { serverVersion } = useConfig()
    const { minor = 0, patch = 0 } = serverVersion ?? {}

    const { type } = authConfig
    const headerAndQueryAuthSupported =
        minor >= 42 ||
        (minor === 41 && patch >= 4) ||
        (minor === 40 && patch >= 7)
    const oauthSupported = minor >= 42

    return (
        <>
            <SingleSelectField
                dataTest="select-authentication"
                className="form-field"
                filterable={false}
                selected={type ?? 'none'}
                onChange={({ selected }) =>
                    updateAuthConfig({
                        type:
                            selected === 'none'
                                ? undefined
                                : (selected as AuthScheme),
                    })
                }
                label={i18n.t('Authentication scheme')}
                inputWidth="400px"
            >
                <SingleSelectOption label={i18n.t('None')} value="none" />
                <SingleSelectOption
                    label={i18n.t('Basic')}
                    value="http-basic"
                />
                <SingleSelectOption
                    label={i18n.t('API token')}
                    value="api-token"
                />
                {headerAndQueryAuthSupported && (
                    <SingleSelectOption
                        label={i18n.t('API headers')}
                        value="api-headers"
                    />
                )}
                {headerAndQueryAuthSupported && (
                    <SingleSelectOption
                        label={i18n.t('API query parameters')}
                        value="api-query-params"
                    />
                )}
                {oauthSupported && (
                    <SingleSelectOption
                        label={i18n.t('OAuth2 client credentials')}
                        value="oauth2-client-credentials"
                    />
                )}
            </SingleSelectField>

            {type && (
                <div
                    className={styles.schemeFields}
                    data-test="auth-scheme-fields"
                >
                    {type === 'http-basic' && (
                        <>
                            <InputField
                                dataTest="input-auth-username"
                                className="form-field"
                                value={authConfig.username}
                                onChange={({ value: username }) =>
                                    updateAuthConfig({ username })
                                }
                                label={i18n.t('Username')}
                            />
                            <InputField
                                dataTest="input-auth-password"
                                className="form-field"
                                type="password"
                                autoComplete="off"
                                value={authConfig.password}
                                onChange={({ value: password }) =>
                                    updateAuthConfig({ password })
                                }
                                label={i18n.t('Password')}
                            />
                        </>
                    )}

                    {type === 'api-token' && (
                        <InputField
                            dataTest="input-auth-token"
                            type="password"
                            autoComplete="off"
                            className="form-field"
                            value={authConfig.token}
                            onChange={({ value: token }) =>
                                updateAuthConfig({ token })
                            }
                            label={i18n.t('Token')}
                        />
                    )}

                    {type === 'api-headers' && (
                        <NameValuePairsAdmin
                            dataTest="auth-headers"
                            helpText={i18n.t(
                                'Headers carrying credentials, sent to the upstream with every request'
                            )}
                            nameLabel={i18n.t('Auth header name')}
                            valueLabel={i18n.t('Secret value')}
                            emptyText={i18n.t('No authentication headers yet')}
                            maskValues
                            nameValuePairs={authConfig.headers}
                            setNameValuePairs={(headers) =>
                                updateAuthConfig({ headers })
                            }
                        />
                    )}

                    {type === 'api-query-params' && (
                        <NameValuePairsAdmin
                            dataTest="auth-query-params"
                            helpText={i18n.t(
                                'Query parameters carrying credentials, added to every upstream request'
                            )}
                            nameLabel={i18n.t('Parameter name')}
                            valueLabel={i18n.t('Secret value')}
                            emptyText={i18n.t(
                                'No authentication query parameters yet'
                            )}
                            maskValues
                            nameValuePairs={authConfig.queryParams}
                            setNameValuePairs={(queryParams) =>
                                updateAuthConfig({ queryParams })
                            }
                        />
                    )}

                    {type === 'oauth2-client-credentials' && (
                        <>
                            <InputField
                                dataTest="input-auth-client-id"
                                className="form-field"
                                value={authConfig.clientId}
                                onChange={({ value: clientId }) =>
                                    updateAuthConfig({ clientId })
                                }
                                label={i18n.t('Client ID')}
                            />
                            <InputField
                                dataTest="input-auth-client-secret"
                                className="form-field"
                                type="password"
                                autoComplete="off"
                                value={authConfig.clientSecret}
                                onChange={({ value: clientSecret }) =>
                                    updateAuthConfig({ clientSecret })
                                }
                                label={i18n.t('Client secret')}
                            />
                            <InputField
                                dataTest="input-auth-token-uri"
                                className="form-field"
                                value={authConfig.tokenUri}
                                onChange={({ value: tokenUri }) =>
                                    updateAuthConfig({ tokenUri })
                                }
                                label={i18n.t('Token URI')}
                                placeholder={i18n.t(
                                    'e.g. https://token-service/token'
                                )}
                            />
                        </>
                    )}
                </div>
            )}
        </>
    )
}

export default RouteAuthAdmin
