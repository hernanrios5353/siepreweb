import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import { HttpError } from '@/services/http';
import UiInput from '@/components/ui/UiInput.vue';
import UiButton from '@/components/ui/UiButton.vue';
import UiAlert from '@/components/ui/UiAlert.vue';
const router = useRouter();
const auth = useAuthStore();
const form = reactive({
    email: '',
    password: '',
});
const localError = ref(null);
const serverError = ref(null);
function validate() {
    localError.value = null;
    if (!form.email.trim()) {
        localError.value = 'El correo es obligatorio.';
        return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
        localError.value = 'Ingresa un correo válido.';
        return false;
    }
    if (form.password.length < 8) {
        localError.value = 'La contraseña debe tener al menos 8 caracteres.';
        return false;
    }
    return true;
}
async function onSubmit() {
    serverError.value = null;
    if (!validate())
        return;
    try {
        await auth.login({
            email: form.email.trim().toLowerCase(),
            password: form.password,
        });
        await router.push({ name: 'dashboard' });
    }
    catch (error) {
        if (error instanceof HttpError) {
            serverError.value =
                error.status === 0
                    ? 'No se pudo conectar con el servidor.'
                    : error.message;
        }
        else {
            serverError.value = 'Ocurrió un error inesperado.';
        }
    }
}
const __VLS_ctx = {};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
void __VLS_ctx, __VLS_components, __VLS_intrinsics, __VLS_directives;
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
const __VLS_dotValueBindings = () => ({
    form: {},
    auth: {},
    localError: {},
    serverError: {},
});
const __VLS_template = () => {
    const { form, auth, localError, serverError } = __VLS_dotValueBindings();
    void {};
    __VLS_asFunctionalElement1(__VLS_intrinsics.main, __VLS_intrinsics.main)({
        ...{ class: "login-page" },
    });
    /** @type {__VLS_StyleScopedClasses['login-page']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        ...{ class: "login-card" },
        'aria-labelledby': "login-title",
    });
    /** @type {__VLS_StyleScopedClasses['login-card']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "login-brand" },
    });
    /** @type {__VLS_StyleScopedClasses['login-brand']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "login-brand__mark" },
        'aria-hidden': "true",
    });
    /** @type {__VLS_StyleScopedClasses['login-brand__mark']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({
        id: "login-title",
        ...{ class: "login-title" },
    });
    /** @type {__VLS_StyleScopedClasses['login-title']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "login-subtitle" },
    });
    /** @type {__VLS_StyleScopedClasses['login-subtitle']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.form, __VLS_intrinsics.form)({
        ...{ onSubmit: (onSubmit) },
        ...{ class: "login-form" },
        novalidate: true,
    });
    /** @type {__VLS_StyleScopedClasses['login-form']} */ ;
    const __VLS_0 = UiInput;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        modelValue: (form.value.email),
        // @ts-ignore
        label: "Correo electrónico",
        // @ts-ignore
        type: "email",
        // @ts-ignore
        id: "email",
        // @ts-ignore
        autocomplete: "email",
        // @ts-ignore
        placeholder: "usuario@correo.com",
        // @ts-ignore
        disabled: (auth.value.loading),
        // @ts-ignore
        required: true,
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (form.value.email),
        label: "Correo electrónico",
        type: "email",
        id: "email",
        autocomplete: "email",
        placeholder: "usuario@correo.com",
        disabled: (auth.value.loading),
        required: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    const __VLS_5 = UiInput;
    // @ts-ignore
    const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new {}({
        // @ts-ignore
        modelValue: (form.value.password),
        // @ts-ignore
        label: "Contraseña",
        // @ts-ignore
        type: "password",
        // @ts-ignore
        id: "password",
        // @ts-ignore
        autocomplete: "current-password",
        // @ts-ignore
        placeholder: "••••••••",
        // @ts-ignore
        disabled: (auth.value.loading),
        // @ts-ignore
        required: true,
    }));
    const __VLS_7 = __VLS_6({
        modelValue: (form.value.password),
        label: "Contraseña",
        type: "password",
        id: "password",
        autocomplete: "current-password",
        placeholder: "••••••••",
        disabled: (auth.value.loading),
        required: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_6));
    if (localError.value || serverError.value) {
        const __VLS_10 = UiAlert || UiAlert;
        // @ts-ignore
        const __VLS_11 = __VLS_asFunctionalComponent1(__VLS_10, new {}({
            // @ts-ignore
            variant: "error",
        }));
        const __VLS_12 = __VLS_11({
            variant: "error",
        }, ...__VLS_functionalComponentArgsRest(__VLS_11));
        var __VLS_13;
        const { default: __VLS_15 } = __VLS_nonNull(__VLS_13.slots);
        (localError.value || serverError.value);
        // @ts-ignore
        [form, form, auth, auth, localError, localError, serverError, serverError,];
    }
    const __VLS_16 = UiButton || UiButton;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent1(__VLS_16, new {}({
        // @ts-ignore
        type: "submit",
        // @ts-ignore
        loading: (auth.value.loading),
        // @ts-ignore
        disabled: (auth.value.loading),
    }));
    const __VLS_18 = __VLS_17({
        type: "submit",
        loading: (auth.value.loading),
        disabled: (auth.value.loading),
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    var __VLS_19;
    const { default: __VLS_21 } = __VLS_nonNull(__VLS_19.slots);
    (auth.value.loading ? 'Ingresando...' : 'Ingresar');
    // @ts-ignore
    [auth, auth, auth,];
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "login-foot" },
    });
    /** @type {__VLS_StyleScopedClasses['login-foot']} */ ;
    // @ts-ignore
    [];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
