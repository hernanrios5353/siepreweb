import UiModal from './UiModal.vue';
import UiButton from './UiButton.vue';
const { defineProps, defineEmits, withDefaults, } = {};
const props = withDefaults(defineProps(), {
    title: 'Confirmar acción',
    confirmLabel: 'Confirmar',
    cancelLabel: 'Cancelar',
    variant: 'primary',
    loading: false,
});
const emit = defineEmits();
function onCancel() {
    if (props.loading)
        return;
    emit('update:open', false);
    emit('cancel');
}
function onConfirm() {
    if (props.loading)
        return;
    emit('confirm');
}
const __VLS_defaults = {
    title: 'Confirmar acción',
    confirmLabel: 'Confirmar',
    cancelLabel: 'Cancelar',
    variant: 'primary',
    loading: false,
};
void __VLS_defaults;
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
void __VLS_ctx, __VLS_components, __VLS_intrinsics, __VLS_directives;
const __VLS_template = () => {
    void {};
    const __VLS_0 = UiModal || UiModal;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        ...{ 'onUpdate:open': {} },
        // @ts-ignore
        ...{ 'onClose': {} },
        // @ts-ignore
        open: (__VLS_ctx.open),
        // @ts-ignore
        title: (__VLS_ctx.title),
        // @ts-ignore
        size: "sm",
        // @ts-ignore
        closeOnBackdrop: (!__VLS_ctx.loading),
    }));
    const __VLS_2 = __VLS_1({
        ...{ 'onUpdate:open': {} },
        ...{ 'onClose': {} },
        open: (__VLS_ctx.open),
        title: (__VLS_ctx.title),
        size: "sm",
        closeOnBackdrop: (!__VLS_ctx.loading),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    let __VLS_5;
    const __VLS_6 = {
        /** @type {typeof __VLS_5.'update:open'} */
        'onUpdate:open': ((v) => __VLS_unwrap(emit, {})[0]('update:open', v)),
    };
    void __VLS_6;
    const __VLS_7 = {
        /** @type {typeof __VLS_5.close} */
        onClose: (onCancel),
    };
    void __VLS_7;
    var __VLS_3;
    var __VLS_4;
    const { default: __VLS_8 } = __VLS_nonNull(__VLS_3.slots);
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "confirm-message" },
    });
    /** @type {__VLS_StyleScopedClasses['confirm-message']} */ ;
    (__VLS_ctx.message);
    {
        const { footer: __VLS_9 } = __VLS_nonNull(__VLS_3.slots);
        const __VLS_10 = UiButton || UiButton;
        // @ts-ignore
        const __VLS_11 = __VLS_asFunctionalComponent1(__VLS_10, new {}({
            // @ts-ignore
            ...{ 'onClick': {} },
            // @ts-ignore
            variant: "secondary",
            // @ts-ignore
            disabled: (__VLS_ctx.loading),
        }));
        const __VLS_12 = __VLS_11({
            ...{ 'onClick': {} },
            variant: "secondary",
            disabled: (__VLS_ctx.loading),
        }, ...__VLS_functionalComponentArgsRest(__VLS_11));
        let __VLS_15;
        const __VLS_16 = {
            /** @type {typeof __VLS_15.click} */
            onClick: (onCancel),
        };
        void __VLS_16;
        var __VLS_13;
        var __VLS_14;
        const { default: __VLS_17 } = __VLS_nonNull(__VLS_13.slots);
        (__VLS_ctx.cancelLabel);
        // @ts-ignore
        [open, title, loading, loading, emit, message, cancelLabel,];
        const __VLS_18 = UiButton || UiButton;
        // @ts-ignore
        const __VLS_19 = __VLS_asFunctionalComponent1(__VLS_18, new {}({
            // @ts-ignore
            ...{ 'onClick': {} },
            // @ts-ignore
            variant: (__VLS_ctx.variant),
            // @ts-ignore
            loading: (__VLS_ctx.loading),
        }));
        const __VLS_20 = __VLS_19({
            ...{ 'onClick': {} },
            variant: (__VLS_ctx.variant),
            loading: (__VLS_ctx.loading),
        }, ...__VLS_functionalComponentArgsRest(__VLS_19));
        let __VLS_23;
        const __VLS_24 = {
            /** @type {typeof __VLS_23.click} */
            onClick: (onConfirm),
        };
        void __VLS_24;
        var __VLS_21;
        var __VLS_22;
        const { default: __VLS_25 } = __VLS_nonNull(__VLS_21.slots);
        (__VLS_ctx.confirmLabel);
        // @ts-ignore
        [loading, variant, confirmLabel,];
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    // @ts-ignore
    [];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default {};
