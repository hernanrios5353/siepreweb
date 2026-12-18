import { RouterView } from 'vue-router';
import AppHeader from './AppHeader.vue';
import AppSidebar from './AppSidebar.vue';
import { useSidebar } from '@/composables/useSidebar';
const { collapsed, toggle } = useSidebar();
const __VLS_ctx = {};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
void __VLS_ctx, __VLS_components, __VLS_intrinsics, __VLS_directives;
const __VLS_template = () => {
    void {};
    /** @type {__VLS_StyleScopedClasses['app-body']} */ ;
    /** @type {__VLS_StyleScopedClasses['app-content']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "app-shell" },
    });
    /** @type {__VLS_StyleScopedClasses['app-shell']} */ ;
    const __VLS_0 = AppHeader;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({}));
    const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "app-body" },
    });
    /** @type {__VLS_StyleScopedClasses['app-body']} */ ;
    const __VLS_5 = AppSidebar;
    // @ts-ignore
    const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new {}({
        // @ts-ignore
        ...{ 'onToggle': {} },
        // @ts-ignore
        collapsed: (__VLS_unwrap(collapsed, {})[0]),
    }));
    const __VLS_7 = __VLS_6({
        ...{ 'onToggle': {} },
        collapsed: (__VLS_unwrap(collapsed, {})[0]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_6));
    let __VLS_10;
    const __VLS_11 = {
        /** @type {typeof __VLS_10.toggle} */
        onToggle: (__VLS_unwrap(toggle, {})[0]),
    };
    void __VLS_11;
    var __VLS_8;
    var __VLS_9;
    __VLS_asFunctionalElement1(__VLS_intrinsics.main, __VLS_intrinsics.main)({
        ...{ class: "app-content" },
    });
    /** @type {__VLS_StyleScopedClasses['app-content']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "app-content__inner" },
    });
    /** @type {__VLS_StyleScopedClasses['app-content__inner']} */ ;
    let __VLS_12;
    /** @ts-ignore @type { | typeof RouterView} */
    RouterView;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent1(__VLS_12, new {}({}));
    const __VLS_14 = __VLS_13({}, ...__VLS_functionalComponentArgsRest(__VLS_13));
    // @ts-ignore
    [collapsed, toggle,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
