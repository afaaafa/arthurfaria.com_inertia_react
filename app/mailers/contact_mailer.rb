# frozen_string_literal: true

class ContactMailer < ApplicationMailer
  default from: ENV.fetch("MAILER_FROM", "from@example.com")
  default to: ENV.fetch("CONTACT_EMAIL", "af.arthurfaria@gmail.com")

  def new_request(name:, email:, message:)
    @name = name
    @email = email
    @message = message

    mail(
      subject: "[arthurfaria.com] New contact request from #{name}"
    )
  end
end
