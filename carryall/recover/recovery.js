(() => {
  const supabaseUrl = 'https://upbbtfbjpvicyszqqjqx.supabase.co';
  const publishableKey =
    'sb_publishable_fU1LHeMp2dki0Tx8XBmk5Q_tEOaC9xZ';
  const messages = {
    fr: {
      title: 'Réinitialiser votre mot de passe',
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
      success: 'Votre mot de passe Carryall a été modifié. Vous pouvez vous connecter dans l’application.',
      home: 'Retour au site 037 Labs',
      showPassword: 'Afficher le mot de passe',
      hidePassword: 'Masquer le mot de passe',
    },
    en: {
      title: 'Reset your password',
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
      success: 'Your Carryall password has been updated. You can sign in in the app.',
      home: 'Back to 037 Labs',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
    },
    de: {
      title: 'Passwort zurücksetzen',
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
      success: 'Dein Carryall-Passwort wurde geändert. Du kannst dich in der App anmelden.',
      home: 'Zurück zu 037 Labs',
      showPassword: 'Passwort anzeigen',
      hidePassword: 'Passwort verbergen',
    },
    es: {
      title: 'Restablecer contraseña',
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
      success: 'Se ha actualizado tu contraseña de Carryall. Ya puedes iniciar sesión en la aplicación.',
      home: 'Volver a 037 Labs',
      showPassword: 'Mostrar contraseña',
      hidePassword: 'Ocultar contraseña',
    },
    it: {
      title: 'Reimposta la password',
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
      success: 'La password Carryall è stata aggiornata. Ora puoi accedere dall’app.',
      home: 'Torna a 037 Labs',
      showPassword: 'Mostra password',
      hidePassword: 'Nascondi password',
    },
    ja: {
      title: 'パスワードを再設定',
      checking: '安全なリンクを確認しています…',
      choose: 'Carryall アカウントの新しいパスワードを設定してください。',
      invalid: 'リンクが無効か期限切れです。Carryall から新しいリンクをリクエストしてください。',
      password: '新しいパスワード（8文字以上）',
      confirm: '新しいパスワードを確認',
      save: 'パスワードを保存',
      mismatch: '2つのパスワードが一致しません。',
      weak: '8文字以上のパスワードを設定してください。',
      failed: 'パスワードを変更できませんでした。接続を確認するか、新しいリンクをリクエストしてください。',
      success: 'Carryall のパスワードを変更しました。アプリからログインできます。',
      home: '037 Labs に戻る',
      showPassword: 'パスワードを表示',
      hidePassword: 'パスワードを隠す',
    },
    pt: {
      title: 'Redefinir senha',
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
      success: 'Sua senha Carryall foi atualizada. Você pode entrar pelo aplicativo.',
      home: 'Voltar para 037 Labs',
      showPassword: 'Mostrar senha',
      hidePassword: 'Ocultar senha',
    },
    zh: {
      title: '重置密码',
      checking: '正在验证安全链接…',
      choose: '请为 Carryall 账户设置新密码。',
      invalid: '此恢复链接无效或已过期。请在 Carryall 中重新申请。',
      password: '新密码（至少 8 个字符）',
      confirm: '确认新密码',
      save: '保存密码',
      mismatch: '两次输入的密码不一致。',
      weak: '请设置至少 8 个字符的密码。',
      failed: '无法更改密码。请检查网络连接或重新申请链接。',
      success: 'Carryall 密码已更新。现在可以在应用中登录。',
      home: '返回 037 Labs',
      showPassword: '显示密码',
      hidePassword: '隐藏密码',
    },
  };
  const language = (navigator.language || 'fr').slice(0, 2).toLowerCase();
  const copy = messages[language] || messages.fr;
  const status = document.getElementById('status');
  const form = document.getElementById('password-form');
  const passwordInput = document.getElementById('password');
  const confirmInput = document.getElementById('confirm-password');
  const error = document.getElementById('error');
  const submit = document.getElementById('submit');
  const visibilityToggles = document.querySelectorAll(
    '[data-password-toggle]',
  );
  let accessToken;

  document.documentElement.lang = messages[language] ? language : 'fr';
  document.getElementById('title').textContent = copy.title;
  document.getElementById('password-label').textContent = copy.password;
  document.getElementById('confirm-label').textContent = copy.confirm;
  document.getElementById('submit').textContent = copy.save;
  document.getElementById('home-link').textContent = copy.home;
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
      status.classList.remove('error');
      status.textContent = copy.choose;
      form.hidden = false;
      passwordInput.focus();
    } catch {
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
    status.classList.remove('error');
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
        if (result.code === 'same_password') {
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
