import {
    Box,
    Button,
    Field,
    IconDelete16,
    InputField,
    Table,
    TableBody,
    TableCell,
    TableCellHead,
    TableHead,
    TableRow,
} from '@dhis2/ui'
import React, { useRef, useState } from 'react'
import i18n from '../../locales'
import { nameValuePairs } from '../../types/RouteInfo'
import styles from './NameValuePairsAdmin.module.css'

type nameValuePairsProps = {
    label: string
    nameValuePairs: nameValuePairs
    helpText?: string
    nameLabel?: string
    valueLabel?: string
    maskValues?: boolean
    setNameValuePairs: (NameValuePairs) => void
}
const NameValuePairsAdmin = (props: nameValuePairsProps) => {
    const {
        label,
        nameValuePairs = {},
        helpText,
        nameLabel,
        valueLabel,
        maskValues = false,
        setNameValuePairs,
    } = props
    const [nameToAdd, setNameToAdd] = useState<string>()
    const [valueToAdd, setValueToAdd] = useState<string>()
    const inputRef = useRef(null)

    const addNameValue = () => {
        setNameToAdd('')
        setValueToAdd('')
        setNameValuePairs({ ...nameValuePairs, [nameToAdd]: valueToAdd })
    }

    const removeNameValue = (name) => {
        const newNameValuePairs = { ...nameValuePairs }
        delete newNameValuePairs[name]
        setNameValuePairs(newNameValuePairs)
    }
    return (
        <Box width="400px">
            <Field label={label} helpText={helpText} className="form-field">
                <Table
                    dataTest="table-custom-headers"
                    className={styles.nameValueTable}
                >
                    {Object.keys(nameValuePairs)?.length > 0 && (
                        <TableHead>
                            <TableRow>
                                <TableCellHead>{nameLabel}</TableCellHead>
                                <TableCellHead>{valueLabel}</TableCellHead>
                            </TableRow>
                        </TableHead>
                    )}
                    <TableBody>
                        {Object.keys(nameValuePairs).map((name) => {
                            return (
                                <TableRow key={name}>
                                    <TableCell>{name}</TableCell>
                                    <TableCell>
                                        {maskValues
                                            ? '••••••••'
                                            : nameValuePairs[name]}
                                    </TableCell>
                                    <TableCell>
                                        <Button
                                            title={i18n.t('Remove Entry')}
                                            aria-label={i18n.t('Remove Entry')}
                                            icon={<IconDelete16 />}
                                            onClick={() =>
                                                removeNameValue(name)
                                            }
                                        ></Button>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>

                <div className={styles.addNameValuePair}>
                    <div>
                        <InputField
                            value={nameToAdd}
                            onChange={({ value }) => setNameToAdd(value)}
                            placeholder={nameLabel}
                            ref={inputRef}
                        />
                    </div>
                    <div>
                        <InputField
                            value={valueToAdd}
                            onChange={({ value }) => setValueToAdd(value)}
                            type={maskValues ? 'password' : 'text'}
                            placeholder={valueLabel}
                        />
                    </div>
                    <div>
                        <Button
                            type="button"
                            large
                            disabled={!nameToAdd || !valueToAdd}
                            onClick={addNameValue}
                        >
                            {i18n.t('Add')}
                        </Button>
                    </div>
                </div>
            </Field>
        </Box>
    )
}

export default NameValuePairsAdmin
