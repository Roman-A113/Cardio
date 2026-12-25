import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/routes";
import { CONSENT } from "@/shared/constants";
import { useAuthForm } from "../model/useAuthForm.ts";
import "./AuthForm.css";

const EyeIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 3l18 18" />
    <path d="M10.6 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-2.7 3.7" />
    <path d="M6.6 6.7A17.5 17.5 0 0 0 2 12s3.5 7 10 7a10.7 10.7 0 0 0 4.3-.9" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </svg>
);

const AuthForm: React.FC = () => {
  const {
    isRegistering,
    email,
    setEmail,
    password,
    setPassword,
    consent,
    setConsent,
    error,
    submitting,
    submit,
    toggleMode,
  } = useAuthForm();
  const [showPassword, setShowPassword] = useState(false);

  return (
      <section className="auth-page">
        <form className="auth-card" onSubmit={submit}>
          <h1>{isRegistering ? "Регистрация" : "Вход в личный кабинет"}</h1>
          <p className="auth-card__description">
            {isRegistering
                ? "Создайте аккаунт, указав email и пароль."
                : "Введите email и пароль, чтобы продолжить."}
          </p>

          <label className="auth-card__field">
            Email
            <input
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                maxLength={254}
            />
          </label>

          <div className="auth-card__field">
            <label htmlFor="auth-password">Пароль</label>
            <div className="auth-card__password">
              <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete={isRegistering ? "new-password" : "current-password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  minLength={isRegistering ? 8 : undefined}
              />
              <button
                  type="button"
                  className="auth-card__password-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                  aria-pressed={showPassword}
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
          </div>

          {isRegistering && (
              <label className="auth-card__consent">
                <input
                    type="checkbox"
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                />
                <span>
                  Я даю{" "}
                  <Link to={ROUTES.consent} target="_blank" rel="noopener noreferrer">
                    {CONSENT.linkText}
                  </Link>
                </span>
              </label>
          )}

          {error && (
              <p className="auth-card__error" role="alert">
                {error}
              </p>
          )}

          <button
              className="auth-card__submit"
              type="submit"
              disabled={submitting}
          >
            {submitting
                ? "Подождите…"
                : isRegistering
                    ? "Создать аккаунт"
                    : "Войти"}
          </button>

          <p className="auth-card__switch">
            {isRegistering ? "Уже есть аккаунт?" : "Ещё нет аккаунта?"}{" "}
            <button type="button" onClick={toggleMode}>
              {isRegistering ? "Войти" : "Зарегистрироваться"}
            </button>
          </p>
          <Link className="auth-card__home" to="/">
            На главную
          </Link>
        </form>
      </section>
  );
};

export default AuthForm;