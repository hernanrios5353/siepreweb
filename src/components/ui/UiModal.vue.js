import { nextTick, ref, watch } from 'vue';
const { defineProps, defineEmits, withDefaults, } = {};
const props = withDefaults(defineProps(), {
    size: 'md',
    closeOnBackdrop: true,
});
const emit = defineEmits();
const panelRef = ref(null);
const titleId = `ui-modal-title-${Math.random().toString(36).slice(2, 8)}`;
function requestClose() {
    emit('update:open', false);
    emit('close');
}
function onBackdropClick() {
    if (props.closeOnBackdrop)
        requestClose();
}
function onKeydown(event) {
    if (event.key === 'Escape') {
        event.stopPropagation();
        requestClose();
        return;
    }
    if (event.key !== 'Tab')
        return;
    const panel = panelRef.value;
    if (!panel)
        return;
    const focusable = panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
    if (focusable.length === 0)
        return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    }
    else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
}
watch(() => props.open, async (value) => {
    if (value) {
        await nextTick();
        panelRef.value?.focus();
    }
});
const __VLS_defaults = {
    size: 'md',
    closeOnBackdrop: true,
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
    /** @type {__VLS_StyleScopedClasses['ui-modal__close']} */ ;
    let __VLS_0;
    /** @ts-ignore @type { | typeof __VLS_components.Teleport | typeof __VLS_components.Teleport} */
    Teleport;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        to: "body",
    }));
    const __VLS_2 = __VLS_1({
        to: "body",
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    var __VLS_3;
    const { default: __VLS_5 } = __VLS_nonNull(__VLS_3.slots);
    if (__VLS_ctx.open) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ onClick: (onBackdropClick) },
            ...{ class: "ui-modal__backdrop" },
            role: "presentation",
        });
        /** @type {__VLS_StyleScopedClasses['ui-modal__backdrop']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ onKeydown: (onKeydown) },
            ref: "panelRef",
            ...{ class: "ui-modal__panel" },
            ...{ class: (`ui-modal__panel--${__VLS_ctx.size}`) },
            role: "dialog",
            'aria-modal': "true",
            'aria-labelledby': (__VLS_ctx.title ? __VLS_unwrap(titleId, {})[0] : undefined),
            tabindex: "-1",
        });
        /** @type {__VLS_StyleScopedClasses['ui-modal__panel']} */ ;
        if (__VLS_ctx.title || __VLS_ctx.$slots.header) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.header, __VLS_intrinsics.header)({
                ...{ class: "ui-modal__head" },
            });
            /** @type {__VLS_StyleScopedClasses['ui-modal__head']} */ ;
            var __VLS_6 = {};
            __VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({
                id: (__VLS_unwrap(titleId, {})[0]),
                ...{ class: "ui-modal__title" },
            });
            /** @type {__VLS_StyleScopedClasses['ui-modal__title']} */ ;
            (__VLS_ctx.title);
            __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
                ...{ onClick: (requestClose) },
                type: "button",
                ...{ class: "ui-modal__close" },
                'aria-label': "Cerrar",
            });
            /** @type {__VLS_StyleScopedClasses['ui-modal__close']} */ ;
        }
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "ui-modal__body" },
        });
        /** @type {__VLS_StyleScopedClasses['ui-modal__body']} */ ;
        var __VLS_8 = {};
        if (__VLS_ctx.$slots.footer) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.footer, __VLS_intrinsics.footer)({
                ...{ class: "ui-modal__footer" },
            });
            /** @type {__VLS_StyleScopedClasses['ui-modal__footer']} */ ;
            var __VLS_10 = {};
        }
    }
    // @ts-ignore
    [open, size, title, title, title, titleId, titleId, $slots, $slots,];
    var __VLS_7 = __VLS_6, __VLS_9 = __VLS_8, __VLS_11 = __VLS_10;
    // @ts-ignore
    [];
    return {
        __VLS_Slots: {},
    };
};
void [__VLS_template, {}];
const __VLS_base = (await import('vue')).defineComponent({
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
const __VLS_export = {};
export default {};
