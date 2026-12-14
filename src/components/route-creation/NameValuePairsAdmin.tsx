import {
    Button,
    Field,
    IconDelete16,
    Input,
    Table,
    TableBody,
    TableCell,
    TableCellHead,
    TableHead,
    TableRow,
} from '@dhis2/ui'
import React, { useState } from 'react'
import i18n from '../../locales'
import { nameValuePairs } from '../../types/RouteInfo'
import styles from './NameValuePairsAdmin.module.css'

type nameValuePairsProps = {
    label?: string
    nameValuePairs: nameValuePairs
    helpText?: string
    nameLabel: string
    valueLabel: string
    emptyText?: string
    maskValues?: boolean
    dataTest?: string
    setNameValuePairs: (NameValuePairs) => void
}

const NameValuePairsAdmin = (props: nameValuePairsProps) => {
    const {
        label,
        nameValuePairs = {},
        helpText,
        nameLabel,
        valueLabel,
        emptyText,
        maskValues = false,
        dataTest = 'name-value-pairs',
        setNameValuePairs,
    } = props
    const [nameToAdd, setNameToAdd] = useState<string>('')
    const [valueToAdd, setValueToAdd] = useState<string>('')

    const names = Object.keys(nameValuePairs)
    const isUpdate = !!nameToAdd && names.includes(nameToAdd)
    const canAdd = !!nameToAdd && !!valueToAdd

    const addNameValue = () => {
        if (!canAdd) {
            return
        }
        setNameValuePairs({ ...nameValuePairs, [nameToAdd]: valueToAdd })
        setNameToAdd('')
        setValueToAdd('')
    }

    const removeNameValue = (name: string) => {
        const newNameValuePairs = { ...nameValuePairs }
        delete newNameValuePairs[name]
        setNameValuePairs(newNameValuePairs)
    }

    // Enter in either input adds the pair instead of submitting the route form
    const onKeyDown = (_, event: React.KeyboardEvent) => {
        if (event.key === 'Enter') {
            event.preventDefault()
            addNameValue()
        }
    }

    return (
        <Field
            label={label}
            helpText={helpText}
            className="form-field"
            dataTest={dataTest}
        >
            {names.length > 0 ? (
                <Table
                    dataTest={`${dataTest}-table`}
                    className={styles.nameValueTable}
                    suppressZebraStriping
                >
                    <TableHead>
                        <TableRow>
                            <TableCellHead dense>{nameLabel}</TableCellHead>
                            <TableCellHead dense>{valueLabel}</TableCellHead>
                            <TableCellHead dense>
                                <span className={styles.visuallyHidden}>
                                    {i18n.t('Actions')}
                                </span>
                            </TableCellHead>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {names.map((name) => (
                            <TableRow key={name}>
                                <TableCell dense className={styles.nameCell}>
                                    {name}
                                </TableCell>
                                <TableCell dense>
                                    {maskValues
                                        ? '••••••••'
                                        : nameValuePairs[name]}
                                </TableCell>
                                <TableCell dense className={styles.actionCell}>
                                    <Button
                                        small
                                        secondary
                                        title={i18n.t('Remove {{name}}', {
                                            name,
                                        })}
                                        aria-label={i18n.t('Remove {{name}}', {
                                            name,
                                        })}
                                        icon={<IconDelete16 />}
                                        onClick={() => removeNameValue(name)}
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            ) : (
                emptyText && <p className={styles.emptyText}>{emptyText}</p>
            )}

            <div className={styles.addNameValuePair}>
                <label>
                    <span className={styles.visuallyHidden}>{nameLabel}</span>
                    <Input
                        value={nameToAdd}
                        onChange={({ value }) => setNameToAdd(value)}
                        onKeyDown={onKeyDown}
                        placeholder={nameLabel}
                        dataTest={`${dataTest}-name`}
                    />
                </label>
                <label>
                    <span className={styles.visuallyHidden}>{valueLabel}</span>
                    <Input
                        value={valueToAdd}
                        onChange={({ value }) => setValueToAdd(value)}
                        onKeyDown={onKeyDown}
                        type={maskValues ? 'password' : 'text'}
                        autoComplete={maskValues ? 'off' : undefined}
                        placeholder={valueLabel}
                        dataTest={`${dataTest}-value`}
                    />
                </label>
                <Button
                    type="button"
                    disabled={!canAdd}
                    onClick={addNameValue}
                    dataTest={`${dataTest}-add`}
                >
                    {isUpdate ? i18n.t('Update') : i18n.t('Add')}
                </Button>
            </div>
        </Field>
    )
}

export default NameValuePairsAdmin
