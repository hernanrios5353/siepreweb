import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import UiBadge from '@/components/ui/UiBadge.vue';
import UiButton from '@/components/ui/UiButton.vue';
import UiConfirmDialog from '@/components/ui/UiConfirmDialog.vue';
const router = useRouter();
const auth = useAuthStore();
const initials = computed(() => {
    const name = auth.user?.name?.trim() ?? '';
    if (!name)
        return '?';
    return name
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() ?? '')
        .join('');
});
const roleVariant = computed(() => auth.user?.role === 'ADMIN' ? 'warning' : 'info');
const confirmLogout = ref(false);
function askLogout() {
    confirmLogout.value = true;
}
function cancelLogout() {
    confirmLogout.value = false;
}
function confirmLogoutAction() {
    confirmLogout.value = false;
    auth.logout();
    router.push({ name: 'login' });
}
const __VLS_ctx = {};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
void __VLS_ctx, __VLS_components, __VLS_intrinsics, __VLS_directives;
void {};
void {};
void {};
const __VLS_dotValueBindings = () => ({
    auth: {},
});
const __VLS_template = () => {
    const { auth } = __VLS_dotValueBindings();
    void {};
    /** @type {__VLS_StyleScopedClasses['user-meta']} */ ;
    /** @type {__VLS_StyleScopedClasses['brand__accent']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.header, __VLS_intrinsics.header)({
        ...{ class: "app-header" },
    });
    /** @type {__VLS_StyleScopedClasses['app-header']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "brand" },
    });
    /** @type {__VLS_StyleScopedClasses['brand']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "brand__mark" },
        'aria-hidden': "true",
    });
    /** @type {__VLS_StyleScopedClasses['brand__mark']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "brand__name" },
    });
    /** @type {__VLS_StyleScopedClasses['brand__name']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "brand__accent" },
    });
    /** @type {__VLS_StyleScopedClasses['brand__accent']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "user-box" },
    });
    /** @type {__VLS_StyleScopedClasses['user-box']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "avatar" },
        'aria-hidden': "true",
    });
    /** @type {__VLS_StyleScopedClasses['avatar']} */ ;
    (__VLS_unwrap(initials, {})[0]);
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "user-meta" },
    });
    /** @type {__VLS_StyleScopedClasses['user-meta']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "user-name" },
    });
    /** @type {__VLS_StyleScopedClasses['user-name']} */ ;
    (auth.value.user?.name ?? 'Usuario');
    if (auth.value.user) {
        const __VLS_0 = UiBadge || UiBadge;
        // @ts-ignore
        const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
            // @ts-ignore
            variant: (__VLS_unwrap(roleVariant, {})[0]),
        }));
        const __VLS_2 = __VLS_1({
            variant: (__VLS_unwrap(roleVariant, {})[0]),
        }, ...__VLS_functionalComponentArgsRest(__VLS_1));
        var __VLS_3;
        const { default: __VLS_5 } = __VLS_nonNull(__VLS_3.slots);
        (auth.value.user.role);
        // @ts-ignore
        [initials, auth, auth, auth, roleVariant,];
    }
    const __VLS_6 = UiButton || UiButton;
    // @ts-ignore
    const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new {}({
        // @ts-ignore
        ...{ 'onClick': {} },
        // @ts-ignore
        variant: "secondary",
        // @ts-ignore
        size: "sm",
    }));
    const __VLS_8 = __VLS_7({
        ...{ 'onClick': {} },
        variant: "secondary",
        size: "sm",
    }, ...__VLS_functionalComponentArgsRest(__VLS_7));
    let __VLS_11;
    const __VLS_12 = {
        /** @type {typeof __VLS_11.click} */
        onClick: (askLogout),
    };
    void __VLS_12;
    var __VLS_9;
    var __VLS_10;
    const { default: __VLS_13 } = __VLS_nonNull(__VLS_9.slots);
    // @ts-ignore
    [];
    const __VLS_14 = UiConfirmDialog;
    // @ts-ignore
    const __VLS_15 = __VLS_asFunctionalComponent1(__VLS_14, new {}({
        // @ts-ignore
        ...{ 'onConfirm': {} },
        // @ts-ignore
        ...{ 'onCancel': {} },
        // @ts-ignore
        open: (__VLS_unwrap(confirmLogout, {})[0]),
        // @ts-ignore
        title: "Cerrar sesión",
        // @ts-ignore
        message: "¿Seguro que deseas cerrar sesión? Tendrás que volver a ingresar tus credenciales.",
        // @ts-ignore
        confirmLabel: "Cerrar sesión",
        // @ts-ignore
        cancelLabel: "Cancelar",
        // @ts-ignore
        variant: "primary",
    }));
    const __VLS_16 = __VLS_15({
        ...{ 'onConfirm': {} },
        ...{ 'onCancel': {} },
        open: (__VLS_unwrap(confirmLogout, {})[0]),
        title: "Cerrar sesión",
        message: "¿Seguro que deseas cerrar sesión? Tendrás que volver a ingresar tus credenciales.",
        confirmLabel: "Cerrar sesión",
        cancelLabel: "Cancelar",
        variant: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_15));
    let __VLS_19;
    const __VLS_20 = {
        /** @type {typeof __VLS_19.confirm} */
        onConfirm: (confirmLogoutAction),
    };
    void __VLS_20;
    const __VLS_21 = {
        /** @type {typeof __VLS_19.cancel} */
        onCancel: (cancelLogout),
    };
    void __VLS_21;
    var __VLS_17;
    var __VLS_18;
    // @ts-ignore
    [confirmLogout,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
