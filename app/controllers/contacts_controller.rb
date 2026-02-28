# frozen_string_literal: true

class ContactsController < ApplicationController
  def create
    name = params.require(:name).to_s.strip
    email = params.require(:email).to_s.strip
    message = params.require(:message).to_s.strip

    if name.blank? || email.blank? || message.blank?
      return render json: { error: "Name, email and message are required." }, status: :unprocessable_entity
    end

    unless valid_email?(email)
      return render json: { error: "Invalid email address." }, status: :unprocessable_entity
    end

    ContactMailer.new_request(name:, email:, message:).deliver_later

    render json: { success: true, message: "Message sent. Thank you!" }
  rescue ActionController::ParameterMissing
    render json: { error: "Required fields: name, email and message." }, status: :unprocessable_entity
  end

  private

  def valid_email?(email)
    email.match?(/\A[\w+\-.]+@[a-z\d\-]+(\.[a-z\d\-]+)*\.[a-z]+\z/i)
  end
end
