import { computed } from 'vue';
import UiButton from './UiButton.vue';
const { defineProps, defineEmits, } = {};
const props = defineProps();
const emit = defineEmits();
const canPrev = computed(() => props.page > 1);
const canNext = computed(() => props.page < props.totalPages);
function go(next) {
    const clamped = Math.min(Math.max(1, next), props.totalPages);
    if (clamped !== props.page)
        emit('change', clamped);
}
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
void {};
void {};
const __VLS_dotValueBindings = () => ({
    canPrev: {},
    canNext: {},
});
const __VLS_template = () => {
    const { canPrev, canNext } = __VLS_dotValueBindings();
    void {};
    __VLS_asFunctionalElement1(__VLS_intrinsics.nav, __VLS_intrinsics.nav)({
        ...{ class: "ui-pager" },
        'aria-label': "Paginación",
    });
    /** @type {__VLS_StyleScopedClasses['ui-pager']} */ ;
    const __VLS_0 = UiButton || UiButton;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        ...{ 'onClick': {} },
        // @ts-ignore
        variant: "secondary",
        // @ts-ignore
        size: "sm",
        // @ts-ignore
        disabled: (!canPrev.value),
    }));
    const __VLS_2 = __VLS_1({
        ...{ 'onClick': {} },
        variant: "secondary",
        size: "sm",
        disabled: (!canPrev.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    let __VLS_5;
    const __VLS_6 = {
        /** @type {typeof __VLS_5.click} */
        onClick: (...[$event]) => {
            void $event;
            return (go(__VLS_ctx.page - 1));
            // @ts-ignore
            [canPrev, page,];
        },
    };
    void __VLS_6;
    var __VLS_3;
    var __VLS_4;
    const { default: __VLS_7 } = __VLS_nonNull(__VLS_3.slots);
    // @ts-ignore
    [];
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "ui-pager__info" },
    });
    /** @type {__VLS_StyleScopedClasses['ui-pager__info']} */ ;
    (__VLS_ctx.page);
    (__VLS_ctx.totalPages);
    const __VLS_8 = UiButton || UiButton;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent1(__VLS_8, new {}({
        // @ts-ignore
        ...{ 'onClick': {} },
        // @ts-ignore
        variant: "secondary",
        // @ts-ignore
        size: "sm",
        // @ts-ignore
        disabled: (!canNext.value),
    }));
    const __VLS_10 = __VLS_9({
        ...{ 'onClick': {} },
        variant: "secondary",
        size: "sm",
        disabled: (!canNext.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    let __VLS_13;
    const __VLS_14 = {
        /** @type {typeof __VLS_13.click} */
        onClick: (...[$event]) => {
            void $event;
            return (go(__VLS_ctx.page + 1));
            // @ts-ignore
            [page, page, totalPages, canNext,];
        },
    };
    void __VLS_14;
    var __VLS_11;
    var __VLS_12;
    const { default: __VLS_15 } = __VLS_nonNull(__VLS_11.slots);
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
});
export default {};
