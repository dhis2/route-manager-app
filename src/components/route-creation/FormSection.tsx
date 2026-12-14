import React from 'react'
import styles from './FormSection.module.css'

type FormSectionProps = {
    title: string
    description?: string
    dataTest?: string
    children: React.ReactNode
}

/**
 * Groups related fields under a heading, so the route form reads as a few
 * clear sections instead of one long list of inputs.
 */
const FormSection: React.FC<FormSectionProps> = ({
    title,
    description,
    dataTest,
    children,
}) => (
    <section className={styles.section} data-test={dataTest}>
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
        {children}
    </section>
)

export default FormSection
