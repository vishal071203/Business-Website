
import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const schema = yup.object({
  name: yup.string().required('Name is required').min(2),
  email: yup.string().required('Email is required').email('Must be a valid email'),
  message: yup.string().required('Message is required').min(5)
}).required()

export default function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm({
    resolver: yupResolver(schema)
  })

  const onSubmit = async data => {
    // mock submit - replace with real API call
    await new Promise(r => setTimeout(r, 600))
    alert('Message sent (mock): ' + JSON.stringify(data))
  }

  return (
    <section className="container">
      <h1>Contact</h1>
      <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label>
          <span className="label">Name</span>
          <input {...register('name')} aria-invalid={errors.name ? 'true' : 'false'} />
          {errors.name && <div className="field-error" role="alert">{errors.name.message}</div>}
        </label>

        <label>
          <span className="label">Email</span>
          <input {...register('email')} type="email" aria-invalid={errors.email ? 'true' : 'false'} />
          {errors.email && <div className="field-error" role="alert">{errors.email.message}</div>}
        </label>

        <label>
          <span className="label">Message</span>
          <textarea {...register('message')} aria-invalid={errors.message ? 'true' : 'false'}></textarea>
          {errors.message && <div className="field-error" role="alert">{errors.message.message}</div>}
        </label>

        <div className="form-actions">
          <button type="submit" className="btn primary" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send Message'}</button>
        </div>
        {isSubmitSuccessful && <div className="submit-success" role="status">Thanks — your message was sent.</div>}
      </form>
    </section>
  )
}
