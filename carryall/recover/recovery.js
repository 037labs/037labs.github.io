(() => {
  const supabaseUrl = 'https://upbbtfbjpvicyszqqjqx.supabase.co';
  const publishableKey =
    'sb_publishable_fU1LHeMp2dki0Tx8XBmk5Q_tEOaC9xZ';
  const messages = {
    fr: {
      title: 'Réinitialiser votre mot de passe',
      successTitle: 'Mot de passe enregistré',
      checking: 'Vérification du lien sécurisé…',
      choose: 'Choisissez un nouveau mot de passe pour votre compte Carryall.',
      invalid:
        'Ce lien de récupération est invalide ou a expiré. Demandez-en un nouveau depuis Carryall.',
      password: 'Nouveau mot de passe (8 caractères minimum)',
      confirm: 'Confirmer le nouveau mot de passe',
      save: 'Enregistrer le mot de passe',
      mismatch: 'Les deux mots de passe ne correspondent pas.',
      weak: 'Choisissez un mot de passe d’au moins 8 caractères.',
      failed:
        'Le mot de passe n’a pas pu être modifié. Vérifiez votre connexion ou demandez un nouveau lien.',
      success:
        'Vous pouvez maintenant vous connecter dans Carryall avec ce mot de passe.',
      home: 'Retour au site 037 Labs',
      openApp: 'Ouvrir Carryall',
      playStore: 'Télécharger Carryall sur Google Play',
      showPassword: 'Afficher le mot de passe',
      hidePassword: 'Masquer le mot de passe',
    },
    en: {
      title: 'Reset your password',
      successTitle: 'Password saved',
      checking: 'Verifying your secure link…',
      choose: 'Choose a new password for your Carryall account.',
      invalid:
        'This recovery link is invalid or has expired. Request a new one from Carryall.',
      password: 'New password (at least 8 characters)',
      confirm: 'Confirm new password',
      save: 'Save password',
      mismatch: 'The passwords do not match.',
      weak: 'Choose a password with at least 8 characters.',
      failed:
        'The password could not be changed. Check your connection or request a new link.',
      success: 'You can now sign in to Carryall with this password.',
      home: 'Back to 037 Labs',
      openApp: 'Open Carryall',
      playStore: 'Get Carryall on Google Play',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
    },
    de: {
      title: 'Passwort zurücksetzen',
      successTitle: 'Passwort gespeichert',
      checking: 'Sicherer Link wird überprüft…',
      choose: 'Wähle ein neues Passwort für dein Carryall-Konto.',
      invalid:
        'Dieser Wiederherstellungslink ist ungültig oder abgelaufen. Fordere in Carryall einen neuen an.',
      password: 'Neues Passwort (mindestens 8 Zeichen)',
      confirm: 'Neues Passwort bestätigen',
      save: 'Passwort speichern',
      mismatch: 'Die Passwörter stimmen nicht überein.',
      weak: 'Wähle ein Passwort mit mindestens 8 Zeichen.',
      failed:
        'Das Passwort konnte nicht geändert werden. Prüfe die Verbindung oder fordere einen neuen Link an.',
      success: 'Du kannst dich jetzt mit diesem Passwort bei Carryall anmelden.',
      home: 'Zurück zu 037 Labs',
      openApp: 'Carryall öffnen',
      playStore: 'Carryall bei Google Play herunterladen',
      showPassword: 'Passwort anzeigen',
      hidePassword: 'Passwort verbergen',
    },
    es: {
      title: 'Restablecer contraseña',
      successTitle: 'Contraseña guardada',
      checking: 'Verificando el enlace seguro…',
      choose: 'Elige una nueva contraseña para tu cuenta Carryall.',
      invalid:
        'Este enlace no es válido o ha caducado. Solicita uno nuevo desde Carryall.',
      password: 'Nueva contraseña (mínimo 8 caracteres)',
      confirm: 'Confirmar nueva contraseña',
      save: 'Guardar contraseña',
      mismatch: 'Las contraseñas no coinciden.',
      weak: 'Elige una contraseña de al menos 8 caracteres.',
      failed:
        'No se pudo cambiar la contraseña. Comprueba la conexión o solicita un enlace nuevo.',
      success: 'Ya puedes iniciar sesión en Carryall con esta contraseña.',
      home: 'Volver a 037 Labs',
      openApp: 'Abrir Carryall',
      playStore: 'Descargar Carryall en Google Play',
      showPassword: 'Mostrar contraseña',
      hidePassword: 'Ocultar contraseña',
    },
    it: {
      title: 'Reimposta la password',
      successTitle: 'Password salvata',
      checking: 'Verifica del link sicuro…',
      choose: 'Scegli una nuova password per il tuo account Carryall.',
      invalid:
        'Questo link non è valido o è scaduto. Richiedine uno nuovo da Carryall.',
      password: 'Nuova password (almeno 8 caratteri)',
      confirm: 'Conferma la nuova password',
      save: 'Salva password',
      mismatch: 'Le password non coincidono.',
      weak: 'Scegli una password di almeno 8 caratteri.',
      failed:
        'Impossibile cambiare la password. Controlla la connessione o richiedi un nuovo link.',
      success: 'Ora puoi accedere a Carryall con questa password.',
      home: 'Torna a 037 Labs',
      openApp: 'Apri Carryall',
      playStore: 'Scarica Carryall su Google Play',
      showPassword: 'Mostra password',
      hidePassword: 'Nascondi password',
    },
    ja: {
      title: 'パスワードを再設定',
      successTitle: 'パスワードを保存しました',
      checking: '安全なリンクを確認しています…',
      choose: 'Carryall アカウントの新しいパスワードを設定してください。',
      invalid: 'リンクが無効か期限切れです。Carryall から新しいリンクをリクエストしてください。',
      password: '新しいパスワード（8文字以上）',
      confirm: '新しいパスワードを確認',
      save: 'パスワードを保存',
      mismatch: '2つのパスワードが一致しません。',
      weak: '8文字以上のパスワードを設定してください。',
      failed: 'パスワードを変更できませんでした。接続を確認するか、新しいリンクをリクエストしてください。',
      success: 'このパスワードで Carryall にログインできます。',
      home: '037 Labs に戻る',
      openApp: 'Carryall を開く',
      playStore: 'Google Play から Carryall をダウンロード',
      showPassword: 'パスワードを表示',
      hidePassword: 'パスワードを隠す',
    },
    pt: {
      title: 'Redefinir senha',
      successTitle: 'Senha salva',
      checking: 'Verificando o link seguro…',
      choose: 'Escolha uma nova senha para sua conta Carryall.',
      invalid:
        'Este link é inválido ou expirou. Solicite outro pelo Carryall.',
      password: 'Nova senha (mínimo de 8 caracteres)',
      confirm: 'Confirme a nova senha',
      save: 'Salvar senha',
      mismatch: 'As senhas não coincidem.',
      weak: 'Escolha uma senha com pelo menos 8 caracteres.',
      failed:
        'Não foi possível alterar a senha. Verifique a conexão ou solicite um novo link.',
      success: 'Agora você pode entrar no Carryall com esta senha.',
      home: 'Voltar para 037 Labs',
      openApp: 'Abrir Carryall',
      playStore: 'Baixar Carryall no Google Play',
      showPassword: 'Mostrar senha',
      hidePassword: 'Ocultar senha',
    },
    zh: {
      title: '重置密码',
      successTitle: '密码已保存',
      checking: '正在验证安全链接…',
      choose: '请为 Carryall 账户设置新密码。',
      invalid: '此恢复链接无效或已过期。请在 Carryall 中重新申请。',
      password: '新密码（至少 8 个字符）',
      confirm: '确认新密码',
      save: '保存密码',
      mismatch: '两次输入的密码不一致。',
      weak: '请设置至少 8 个字符的密码。',
      failed: '无法更改密码。请检查网络连接或重新申请链接。',
      success: '现在可以使用此密码登录 Carryall。',
      home: '返回 037 Labs',
      openApp: '打开 Carryall',
      playStore: '从 Google Play 下载 Carryall',
      showPassword: '显示密码',
      hidePassword: '隐藏密码',
    },
  };
  const language = (navigator.language || 'fr').slice(0, 2).toLowerCase();
  const copy = messages[language] || messages.fr;
  const status = document.getElementById('status');
  const title = document.getElementById('title');
  const successMark = document.getElementById('success-mark');
  const form = document.getElementById('password-form');
  const passwordInput = document.getElementById('password');
  const confirmInput = document.getElementById('confirm-password');
  const error = document.getElementById('error');
  const submit = document.getElementById('submit');
  const appLink = document.getElementById('app-link');
  const storeLink = document.getElementById('store-link');
  const visibilityToggles = document.querySelectorAll(
    '[data-password-toggle]',
  );
  let accessToken;

  const playStoreUrl =
    'https://play.google.com/store/apps/details?id=com.labs037.carryall';
  const isAndroid = /Android/i.test(navigator.userAgent);
  appLink.href = isAndroid
    ? `intent://open#Intent;scheme=carryall;package=com.labs037.carryall;S.browser_fallback_url=${encodeURIComponent(playStoreUrl)};end`
    : 'carryall://open';
  appLink.addEventListener('click', (event) => {
    if (isAndroid) return;
    event.preventDefault();
    let fallbackTimer;
    const cleanup = () => {
      window.clearTimeout(fallbackTimer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', cleanup);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') cleanup();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', cleanup, { once: true });
    fallbackTimer = window.setTimeout(() => {
      if (document.visibilityState !== 'hidden') {
        cleanup();
        window.location.assign(playStoreUrl);
      }
    }, 2500);
    try {
      window.location.assign(appLink.href);
    } catch {
      cleanup();
      window.location.assign(playStoreUrl);
    }
  });
  document.documentElement.lang = messages[language] ? language : 'fr';
  title.textContent = copy.title;
  document.getElementById('password-label').textContent = copy.password;
  document.getElementById('confirm-label').textContent = copy.confirm;
  document.getElementById('submit').textContent = copy.save;
  document.getElementById('home-link').textContent = copy.home;
  appLink.textContent = copy.openApp;
  storeLink.href = playStoreUrl;
  storeLink.textContent = copy.playStore;
  storeLink.hidden = !isAndroid;
  visibilityToggles.forEach((toggle) => {
    toggle.setAttribute('aria-label', copy.showPassword);
    toggle.addEventListener('click', () => {
      const input = document.getElementById(toggle.dataset.passwordToggle);
      const isVisible = input.type === 'password';
      input.type = isVisible ? 'text' : 'password';
      toggle.setAttribute(
        'aria-label',
        isVisible ? copy.hidePassword : copy.showPassword,
      );
      toggle.setAttribute('aria-pressed', String(isVisible));
    });
  });
  status.textContent = copy.checking;

  const parameters = new URLSearchParams(window.location.search);
  const tokenHash = parameters.get('token_hash');
  const tokenType = parameters.get('type');
  window.history.replaceState(null, '', window.location.pathname);

  const showInvalidLink = () => {
    status.classList.remove('success');
    status.textContent = copy.invalid;
    status.classList.add('error');
    form.hidden = true;
  };

  async function verifyRecoveryToken() {
    if (!tokenHash || tokenType !== 'recovery') {
      showInvalidLink();
      return;
    }

    try {
      const response = await fetch(`${supabaseUrl}/auth/v1/verify`, {
        method: 'POST',
        headers: {
          apikey: publishableKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token_hash: tokenHash, type: 'recovery' }),
        referrerPolicy: 'no-referrer',
      });
      const result = await response.json();
      if (!response.ok || typeof result.access_token !== 'string') {
        showInvalidLink();
        return;
      }
      accessToken = result.access_token;
      status.classList.remove('error', 'success');
      status.textContent = copy.choose;
      form.hidden = false;
      passwordInput.focus();
    } catch {
      status.classList.remove('success');
      status.classList.add('error');
      status.textContent = copy.failed;
    }
  }

  const showFormError = (message) => {
    error.textContent = message;
    error.hidden = false;
  };

  const showSuccess = () => {
    accessToken = undefined;
    passwordInput.value = '';
    confirmInput.value = '';
    form.hidden = true;
    successMark.hidden = false;
    appLink.hidden = false;
    storeLink.hidden = !isAndroid;
    title.textContent = copy.successTitle;
    status.classList.remove('error');
    status.classList.add('success');
    status.textContent = copy.success;
  };

  [passwordInput, confirmInput].forEach((input) => {
    input.addEventListener('input', () => {
      error.hidden = true;
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    error.hidden = true;
    if (passwordInput.value.length < 8) {
      showFormError(copy.weak);
      return;
    }
    if (passwordInput.value !== confirmInput.value) {
      showFormError(copy.mismatch);
      return;
    }
    if (!accessToken) {
      showInvalidLink();
      return;
    }

    submit.disabled = true;
    try {
      const response = await fetch(`${supabaseUrl}/auth/v1/user`, {
        method: 'PUT',
        headers: {
          apikey: publishableKey,
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password: passwordInput.value }),
        referrerPolicy: 'no-referrer',
      });
      if (!response.ok) {
        let result;
        try {
          result = await response.json();
        } catch {
          showFormError(copy.failed);
          submit.disabled = false;
          return;
        }
        const code = [
          result.code,
          result.error_code,
          result.error?.code,
        ]
          .filter((value) => typeof value === 'string')
          .join(' ')
          .toLowerCase();
        const message = [
          result.message,
          result.msg,
          result.error_description,
          result.error?.message,
        ]
          .filter((value) => typeof value === 'string')
          .join(' ')
          .toLowerCase();
        const samePassword =
          /\b(?:same_password|password_reused)\b/.test(code) ||
          /\b(?:password|credential)\b.{0,100}\b(?:same as|identical to|matches|has already been used)\b.{0,100}\b(?:current|old|previous|existing)?\s*(?:password|credential)?\b/.test(
            message,
          ) ||
          /\b(?:same as|identical to|matches)\b.{0,100}\b(?:current|old|previous|existing)\s+(?:password|credential)\b/.test(
            message,
          ) ||
          /\b(?:new\s+)?password\b.{0,100}\b(?:must|should|needs to)\s+be different from\b.{0,100}\b(?:current|old|previous|existing)\s+password\b/.test(
            message,
          );
        if (samePassword) {
          showSuccess();
          return;
        }
        showFormError(copy.failed);
        submit.disabled = false;
        return;
      }
      showSuccess();
    } catch {
      showFormError(copy.failed);
      submit.disabled = false;
    }
  });

  void verifyRecoveryToken();
})();
