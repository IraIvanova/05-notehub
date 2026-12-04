import css from './NoteForm.module.css';
import {ErrorMessage, Field, Form, Formik} from "formik";
import {useId} from "react";
import * as Yup from "yup";
import { type NewNote, NOTE_TAGS} from '../../types/note.ts';

interface NoteFormProps {
    onSubmit: (values: NoteFormValues) => void;
    onClose: () => void;
    isPending: boolean
}

interface NoteFormValues {
    title: string;
    content: string;
    tag: string;
}

const initialValues: NoteFormValues = {
    title: "",
    content: "",
    tag: "Todo"
};

const validationSchema = Yup.object({
    title: Yup.string()
        .trim()
        .required("Title is required")
        .min(3, "Title must be at least 3 characters")
        .max(50, "Title must be at most 50 characters"),
    content: Yup.string().max(500, "Content must be at most 500 characters"),
    tag: Yup.string()
        .required("Tag is required")
        .oneOf(NOTE_TAGS, "Select a valid tag"),
});

export default function NoteForm({onSubmit, onClose, isPending}: NoteFormProps) {
    const fieldId = useId();

    const handleCancel = () => {
        onClose();
    }

    const handleSubmit = (
        values: NewNote
    ) => {
        onSubmit(values);
    }

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
                <Form className={css.form}>
                    <div className={css.formGroup}>
                        <label htmlFor={`${fieldId}-title`}>Title</label>
                        <Field type="text" name="title" id={`${fieldId}-title`} className={css.input}/>
                        <ErrorMessage name="title" component="span" className={css.error}/>
                    </div>

                    <div className={css.formGroup}>
                        <label htmlFor={`${fieldId}-content`}>Content</label>
                        <Field as="textarea" name="content" id={`${fieldId}-content`} className={css.textarea}
                               rows={8}/>
                        <ErrorMessage name="content" component="span" className={css.error}/>
                    </div>

                    <div className={css.formGroup}>
                        <label htmlFor={`${fieldId}-tag`}>Tag</label>
                        <Field as="select" name="tag" id={`${fieldId}-tag`} className={css.select}>
                            {NOTE_TAGS.map(tag => <option key={tag} value={tag}>{tag}</option>)}
                        </Field>
                        <ErrorMessage name="tag" component="span" className={css.error}/>
                    </div>

                    <div className={css.actions}>
                        <button type="button" className={css.cancelButton} onClick={handleCancel}>
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className={css.submitButton}
                            disabled={isPending}
                        >
                            Create note
                        </button>
                    </div>
                </Form>
        </Formik>
    );
}