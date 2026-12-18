import { computed, onMounted, reactive, ref } from 'vue';
import { useOrdersStore } from '@/stores/orders.store';
import { HttpError } from '@/services/http';
import { formatCurrency } from '@/utils/formatters';
import UiButton from '@/components/ui/UiButton.vue';
import UiInput from '@/components/ui/UiInput.vue';
import UiSelect from '@/components/ui/UiSelect.vue';
import UiCard from '@/components/ui/UiCard.vue';
import UiBadge from '@/components/ui/UiBadge.vue';
import UiAlert from '@/components/ui/UiAlert.vue';
import UiSpinner from '@/components/ui/UiSpinner.vue';
import UiEmptyState from '@/components/ui/UiEmptyState.vue';
import UiPagination from '@/components/ui/UiPagination.vue';
import UiModal from '@/components/ui/UiModal.vue';
import UiConfirmDialog from '@/components/ui/UiConfirmDialog.vue';
const store = useOrdersStore();
onMounted(() => {
    void store.fetchAll();
});
const STATUSES = ['Pendiente', 'Procesando', 'Enviado', 'Entregado'];
const statusOptions = STATUSES.map((s) => ({ value: s, label: s }));
const filterStatusOptions = [
    { value: '', label: 'Todos los estados' },
    ...statusOptions,
];
const statusVariant = {
    Pendiente: 'warning',
    Procesando: 'info',
    Enviado: 'neutral',
    Entregado: 'success',
};
// ---- Filtros ----
const search = ref('');
const statusFilter = ref('');
const filtered = computed(() => {
    const term = search.value.trim().toLowerCase();
    return store.items.filter((o) => {
        const matchesTerm = !term ||
            o.code.toLowerCase().includes(term) ||
            o.customer.toLowerCase().includes(term);
        const matchesStatus = !statusFilter.value || o.status === statusFilter.value;
        return matchesTerm && matchesStatus;
    });
});
function clearFilters() {
    search.value = '';
    statusFilter.value = '';
}
// ---- Paginación ----
const page = ref(1);
const pageSize = 10;
const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)));
const paged = computed(() => {
    const start = (page.value - 1) * pageSize;
    return filtered.value.slice(start, start + pageSize);
});
function onPageChange(next) {
    page.value = next;
}
const emptyForm = () => ({ customerName: '', total: 0 });
const showForm = ref(false);
const form = reactive(emptyForm());
const fieldErrors = reactive({
    customerName: '',
    total: '',
});
const formError = ref(null);
const saving = ref(false);
function resetErrors() {
    fieldErrors.customerName = '';
    fieldErrors.total = '';
    formError.value = null;
}
function openCreate() {
    Object.assign(form, emptyForm());
    resetErrors();
    showForm.value = true;
}
function closeForm() {
    showForm.value = false;
    resetErrors();
}
function validate() {
    resetErrors();
    let ok = true;
    if (form.customerName.trim().length < 2) {
        fieldErrors.customerName = 'Mínimo 2 caracteres.';
        ok = false;
    }
    const total = Number(form.total);
    if (Number.isNaN(total) || total <= 0) {
        fieldErrors.total = 'Mayor que 0.';
        ok = false;
    }
    else if (Math.round(total * 100) !== total * 100) {
        fieldErrors.total = 'Máximo 2 decimales.';
        ok = false;
    }
    return ok;
}
async function onSubmit() {
    if (!validate())
        return;
    saving.value = true;
    formError.value = null;
    const dto = {
        customerName: form.customerName.trim(),
        total: Number(form.total),
    };
    try {
        await store.create(dto);
        closeForm();
    }
    catch (error) {
        if (error instanceof HttpError) {
            formError.value =
                error.status === 0
                    ? 'No se pudo conectar con el servidor.'
                    : error.message;
        }
        else {
            formError.value = 'Ocurrió un error inesperado.';
        }
    }
    finally {
        saving.value = false;
    }
}
// ---- Cambiar estado inline ----
const statusUpdating = ref(null);
async function onChangeStatus(order, event) {
    const target = event.target;
    const newStatus = target.value;
    if (newStatus === order.status)
        return;
    statusUpdating.value = order.code;
    store.error = null;
    try {
        await store.changeStatus(order.code, newStatus);
    }
    catch (error) {
        target.value = order.status;
        if (error instanceof HttpError) {
            store.error = error.message;
        }
        else {
            store.error = 'No se pudo actualizar el estado.';
        }
    }
    finally {
        statusUpdating.value = null;
    }
}
// ---- Eliminar con confirmación ----
const confirmOpen = ref(false);
const orderToDelete = ref(null);
const deleting = ref(false);
function askDelete(order) {
    orderToDelete.value = order;
    confirmOpen.value = true;
}
function cancelDelete() {
    confirmOpen.value = false;
    orderToDelete.value = null;
}
async function confirmDelete() {
    const target = orderToDelete.value;
    if (!target)
        return;
    deleting.value = true;
    store.error = null;
    try {
        await store.remove(target.code);
        confirmOpen.value = false;
        orderToDelete.value = null;
    }
    catch (error) {
        if (error instanceof HttpError) {
            store.error = error.message;
        }
        else {
            store.error = 'No se pudo eliminar el pedido.';
        }
    }
    finally {
        deleting.value = false;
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
void {};
void {};
void {};
void {};
void {};
void {};
const __VLS_dotValueBindings = () => ({
    store: {},
    filtered: {},
    statusVariant: {},
    statusUpdating: {},
    form: {},
    fieldErrors: {},
    formError: {},
    orderToDelete: {},
});
const __VLS_template = () => {
    const { store, filtered, statusVariant, statusUpdating, form, fieldErrors, formError, orderToDelete } = __VLS_dotValueBindings();
    void {};
    /** @type {__VLS_StyleScopedClasses['table']} */ ;
    /** @type {__VLS_StyleScopedClasses['table']} */ ;
    /** @type {__VLS_StyleScopedClasses['table']} */ ;
    /** @type {__VLS_StyleScopedClasses['table']} */ ;
    /** @type {__VLS_StyleScopedClasses['inline-select']} */ ;
    /** @type {__VLS_StyleScopedClasses['toolbar']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        ...{ class: "page" },
    });
    /** @type {__VLS_StyleScopedClasses['page']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.header, __VLS_intrinsics.header)({
        ...{ class: "page__head" },
    });
    /** @type {__VLS_StyleScopedClasses['page__head']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({
        ...{ class: "page__title" },
    });
    /** @type {__VLS_StyleScopedClasses['page__title']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "page__subtitle" },
    });
    /** @type {__VLS_StyleScopedClasses['page__subtitle']} */ ;
    const __VLS_0 = UiButton || UiButton;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        ...{ 'onClick': {} },
    }));
    const __VLS_2 = __VLS_1({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    let __VLS_5;
    const __VLS_6 = {
        /** @type {typeof __VLS_5.click} */
        onClick: (openCreate),
    };
    void __VLS_6;
    var __VLS_3;
    var __VLS_4;
    const { default: __VLS_7 } = __VLS_nonNull(__VLS_3.slots);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "toolbar" },
    });
    /** @type {__VLS_StyleScopedClasses['toolbar']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "toolbar__search" },
    });
    /** @type {__VLS_StyleScopedClasses['toolbar__search']} */ ;
    const __VLS_8 = UiInput;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent1(__VLS_8, new {}({
        // @ts-ignore
        modelValue: (__VLS_unwrap(search, {})[0]),
        // @ts-ignore
        type: "search",
        // @ts-ignore
        placeholder: "Buscar por código o cliente",
        // @ts-ignore
        'aria-label': "Buscar pedidos",
    }));
    const __VLS_10 = __VLS_9({
        modelValue: (__VLS_unwrap(search, {})[0]),
        type: "search",
        placeholder: "Buscar por código o cliente",
        'aria-label': "Buscar pedidos",
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "toolbar__select" },
    });
    /** @type {__VLS_StyleScopedClasses['toolbar__select']} */ ;
    const __VLS_13 = UiSelect;
    // @ts-ignore
    const __VLS_14 = __VLS_asFunctionalComponent1(__VLS_13, new {}({
        // @ts-ignore
        modelValue: (__VLS_unwrap(statusFilter, {})[0]),
        // @ts-ignore
        options: (__VLS_unwrap(filterStatusOptions, {})[0]),
        // @ts-ignore
        'aria-label': "Filtrar por estado",
    }));
    const __VLS_15 = __VLS_14({
        modelValue: (__VLS_unwrap(statusFilter, {})[0]),
        options: (__VLS_unwrap(filterStatusOptions, {})[0]),
        'aria-label': "Filtrar por estado",
    }, ...__VLS_functionalComponentArgsRest(__VLS_14));
    if (store.value.error) {
        const __VLS_18 = UiAlert || UiAlert;
        // @ts-ignore
        const __VLS_19 = __VLS_asFunctionalComponent1(__VLS_18, new {}({
            // @ts-ignore
            variant: "error",
        }));
        const __VLS_20 = __VLS_19({
            variant: "error",
        }, ...__VLS_functionalComponentArgsRest(__VLS_19));
        var __VLS_21;
        const { default: __VLS_23 } = __VLS_nonNull(__VLS_21.slots);
        (store.value.error);
        const __VLS_24 = UiButton || UiButton;
        // @ts-ignore
        const __VLS_25 = __VLS_asFunctionalComponent1(__VLS_24, new {}({
            // @ts-ignore
            ...{ 'onClick': {} },
            // @ts-ignore
            variant: "ghost",
            // @ts-ignore
            size: "sm",
        }));
        const __VLS_26 = __VLS_25({
            ...{ 'onClick': {} },
            variant: "ghost",
            size: "sm",
        }, ...__VLS_functionalComponentArgsRest(__VLS_25));
        let __VLS_29;
        const __VLS_30 = {
            /** @type {typeof __VLS_29.click} */
            onClick: (...[$event]) => {
                void $event;
                if (!(store.value.error))
                    throw 0;
                return (store.value.fetchAll());
                // @ts-ignore
                [search, statusFilter, filterStatusOptions, store, store, store,];
            },
        };
        void __VLS_30;
        var __VLS_27;
        var __VLS_28;
        const { default: __VLS_31 } = __VLS_nonNull(__VLS_27.slots);
        // @ts-ignore
        [];
        // @ts-ignore
        [];
    }
    const __VLS_32 = UiCard || UiCard;
    // @ts-ignore
    const __VLS_33 = __VLS_asFunctionalComponent1(__VLS_32, new {}({}));
    const __VLS_34 = __VLS_33({}, ...__VLS_functionalComponentArgsRest(__VLS_33));
    var __VLS_35;
    const { default: __VLS_37 } = __VLS_nonNull(__VLS_35.slots);
    if (store.value.loading) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "center" },
        });
        /** @type {__VLS_StyleScopedClasses['center']} */ ;
        const __VLS_38 = UiSpinner;
        // @ts-ignore
        const __VLS_39 = __VLS_asFunctionalComponent1(__VLS_38, new {}({}));
        const __VLS_40 = __VLS_39({}, ...__VLS_functionalComponentArgsRest(__VLS_39));
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "muted" },
        });
        /** @type {__VLS_StyleScopedClasses['muted']} */ ;
    }
    else if (store.value.items.length === 0) {
        const __VLS_43 = UiEmptyState || UiEmptyState;
        // @ts-ignore
        const __VLS_44 = __VLS_asFunctionalComponent1(__VLS_43, new {}({
            // @ts-ignore
            title: "Aún no hay pedidos",
            // @ts-ignore
            description: "Registra el primer pedido para verlo aquí.",
        }));
        const __VLS_45 = __VLS_44({
            title: "Aún no hay pedidos",
            description: "Registra el primer pedido para verlo aquí.",
        }, ...__VLS_functionalComponentArgsRest(__VLS_44));
        var __VLS_46;
        const { default: __VLS_48 } = __VLS_nonNull(__VLS_46.slots);
        {
            const { action: __VLS_49 } = __VLS_nonNull(__VLS_46.slots);
            const __VLS_50 = UiButton || UiButton;
            // @ts-ignore
            const __VLS_51 = __VLS_asFunctionalComponent1(__VLS_50, new {}({
                // @ts-ignore
                ...{ 'onClick': {} },
            }));
            const __VLS_52 = __VLS_51({
                ...{ 'onClick': {} },
            }, ...__VLS_functionalComponentArgsRest(__VLS_51));
            let __VLS_55;
            const __VLS_56 = {
                /** @type {typeof __VLS_55.click} */
                onClick: (openCreate),
            };
            void __VLS_56;
            var __VLS_53;
            var __VLS_54;
            const { default: __VLS_57 } = __VLS_nonNull(__VLS_53.slots);
            // @ts-ignore
            [store, store,];
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
    }
    else if (filtered.value.length === 0) {
        const __VLS_58 = UiEmptyState || UiEmptyState;
        // @ts-ignore
        const __VLS_59 = __VLS_asFunctionalComponent1(__VLS_58, new {}({
            // @ts-ignore
            title: "Sin coincidencias",
            // @ts-ignore
            description: "Ningún pedido coincide con el filtro actual.",
        }));
        const __VLS_60 = __VLS_59({
            title: "Sin coincidencias",
            description: "Ningún pedido coincide con el filtro actual.",
        }, ...__VLS_functionalComponentArgsRest(__VLS_59));
        var __VLS_61;
        const { default: __VLS_63 } = __VLS_nonNull(__VLS_61.slots);
        {
            const { action: __VLS_64 } = __VLS_nonNull(__VLS_61.slots);
            const __VLS_65 = UiButton || UiButton;
            // @ts-ignore
            const __VLS_66 = __VLS_asFunctionalComponent1(__VLS_65, new {}({
                // @ts-ignore
                ...{ 'onClick': {} },
                // @ts-ignore
                variant: "secondary",
            }));
            const __VLS_67 = __VLS_66({
                ...{ 'onClick': {} },
                variant: "secondary",
            }, ...__VLS_functionalComponentArgsRest(__VLS_66));
            let __VLS_70;
            const __VLS_71 = {
                /** @type {typeof __VLS_70.click} */
                onClick: (clearFilters),
            };
            void __VLS_71;
            var __VLS_68;
            var __VLS_69;
            const { default: __VLS_72 } = __VLS_nonNull(__VLS_68.slots);
            // @ts-ignore
            [filtered,];
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "table-wrap" },
        });
        /** @type {__VLS_StyleScopedClasses['table-wrap']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.table, __VLS_intrinsics.table)({
            ...{ class: "table" },
        });
        /** @type {__VLS_StyleScopedClasses['table']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.thead, __VLS_intrinsics.thead)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.tr, __VLS_intrinsics.tr)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({
            ...{ class: "num" },
        });
        /** @type {__VLS_StyleScopedClasses['num']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({
            ...{ class: "actions-col" },
        });
        /** @type {__VLS_StyleScopedClasses['actions-col']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.tbody, __VLS_intrinsics.tbody)({});
        const __VLS_73 = __VLS_tryAsConstant((__VLS_unwrap(paged, {})[0]));
        for (const [o] of __VLS_vFor(__VLS_nonNull(__VLS_73))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.tr, __VLS_intrinsics.tr)({
                key: (o.code),
            });
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({});
            __VLS_asFunctionalElement1(__VLS_intrinsics.code, __VLS_intrinsics.code)({});
            (o.code);
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({
                ...{ class: "strong" },
            });
            /** @type {__VLS_StyleScopedClasses['strong']} */ ;
            (o.customer);
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({});
            (o.date);
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({
                ...{ class: "num" },
            });
            /** @type {__VLS_StyleScopedClasses['num']} */ ;
            (__VLS_unwrap(formatCurrency, {})[0](o.total));
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({});
            const __VLS_74 = UiBadge || UiBadge;
            // @ts-ignore
            const __VLS_75 = __VLS_asFunctionalComponent1(__VLS_74, new {}({
                // @ts-ignore
                variant: (statusVariant.value[o.status]),
            }));
            const __VLS_76 = __VLS_75({
                variant: (statusVariant.value[o.status]),
            }, ...__VLS_functionalComponentArgsRest(__VLS_75));
            var __VLS_77;
            const { default: __VLS_79 } = __VLS_nonNull(__VLS_77.slots);
            (o.status);
            // @ts-ignore
            [paged, formatCurrency, statusVariant,];
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({
                ...{ class: "actions-col" },
            });
            /** @type {__VLS_StyleScopedClasses['actions-col']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.select, __VLS_intrinsics.select)({
                ...{ onChange: (...[$event]) => {
                        void $event;
                        if (!!(store.value.loading))
                            throw 0;
                        if (!!(store.value.items.length === 0))
                            throw 0;
                        if (!!(filtered.value.length === 0))
                            throw 0;
                        return (onChangeStatus(o, $event));
                        // @ts-ignore
                        [];
                    } },
                ...{ class: "inline-select" },
                value: (o.status),
                disabled: (statusUpdating.value === o.code),
                'aria-label': "Cambiar estado",
            });
            /** @type {__VLS_StyleScopedClasses['inline-select']} */ ;
            const __VLS_80 = __VLS_tryAsConstant((__VLS_unwrap(STATUSES, {})[0]));
            for (const [s] of __VLS_vFor(__VLS_nonNull(__VLS_80))) {
                __VLS_asFunctionalElement1(__VLS_intrinsics.option, __VLS_intrinsics.option)({
                    key: (s),
                    value: (s),
                });
                (s);
                // @ts-ignore
                [statusUpdating, STATUSES,];
            }
            const __VLS_81 = UiButton || UiButton;
            // @ts-ignore
            const __VLS_82 = __VLS_asFunctionalComponent1(__VLS_81, new {}({
                // @ts-ignore
                ...{ 'onClick': {} },
                // @ts-ignore
                variant: "ghost",
                // @ts-ignore
                size: "sm",
            }));
            const __VLS_83 = __VLS_82({
                ...{ 'onClick': {} },
                variant: "ghost",
                size: "sm",
            }, ...__VLS_functionalComponentArgsRest(__VLS_82));
            let __VLS_86;
            const __VLS_87 = {
                /** @type {typeof __VLS_86.click} */
                onClick: (...[$event]) => {
                    void $event;
                    if (!!(store.value.loading))
                        throw 0;
                    if (!!(store.value.items.length === 0))
                        throw 0;
                    if (!!(filtered.value.length === 0))
                        throw 0;
                    return (askDelete(o));
                    // @ts-ignore
                    [];
                },
            };
            void __VLS_87;
            var __VLS_84;
            var __VLS_85;
            const { default: __VLS_88 } = __VLS_nonNull(__VLS_84.slots);
            // @ts-ignore
            [];
            // @ts-ignore
            [];
        }
    }
    if (filtered.value.length > __VLS_unwrap(pageSize, {})[0]) {
        {
            const { footer: __VLS_89 } = __VLS_nonNull(__VLS_35.slots);
            const __VLS_90 = UiPagination;
            // @ts-ignore
            const __VLS_91 = __VLS_asFunctionalComponent1(__VLS_90, new {}({
                // @ts-ignore
                ...{ 'onChange': {} },
                // @ts-ignore
                page: (__VLS_unwrap(page, {})[0]),
                // @ts-ignore
                totalPages: (__VLS_unwrap(totalPages, {})[0]),
            }));
            const __VLS_92 = __VLS_91({
                ...{ 'onChange': {} },
                page: (__VLS_unwrap(page, {})[0]),
                totalPages: (__VLS_unwrap(totalPages, {})[0]),
            }, ...__VLS_functionalComponentArgsRest(__VLS_91));
            let __VLS_95;
            const __VLS_96 = {
                /** @type {typeof __VLS_95.change} */
                onChange: (onPageChange),
            };
            void __VLS_96;
            var __VLS_93;
            var __VLS_94;
            // @ts-ignore
            [filtered, pageSize, page, totalPages,];
        }
    }
    // @ts-ignore
    [];
    const __VLS_97 = UiModal || UiModal;
    // @ts-ignore
    const __VLS_98 = __VLS_asFunctionalComponent1(__VLS_97, new {}({
        // @ts-ignore
        ...{ 'onClose': {} },
        // @ts-ignore
        open: (__VLS_unwrap(showForm, {})[0]),
        // @ts-ignore
        title: "Nuevo pedido",
    }));
    const __VLS_99 = __VLS_98({
        ...{ 'onClose': {} },
        open: (__VLS_unwrap(showForm, {})[0]),
        title: "Nuevo pedido",
    }, ...__VLS_functionalComponentArgsRest(__VLS_98));
    let __VLS_102;
    const __VLS_103 = {
        /** @type {typeof __VLS_102.close} */
        onClose: (closeForm),
    };
    void __VLS_103;
    var __VLS_100;
    var __VLS_101;
    const { default: __VLS_104 } = __VLS_nonNull(__VLS_100.slots);
    __VLS_asFunctionalElement1(__VLS_intrinsics.form, __VLS_intrinsics.form)({
        ...{ onSubmit: (onSubmit) },
        id: "order-form",
        ...{ class: "form-grid" },
        novalidate: true,
    });
    /** @type {__VLS_StyleScopedClasses['form-grid']} */ ;
    const __VLS_105 = UiInput;
    // @ts-ignore
    const __VLS_106 = __VLS_asFunctionalComponent1(__VLS_105, new {}({
        // @ts-ignore
        modelValue: (form.value.customerName),
        // @ts-ignore
        label: "Cliente",
        // @ts-ignore
        id: "o-customer",
        // @ts-ignore
        error: (fieldErrors.value.customerName),
        // @ts-ignore
        disabled: (__VLS_unwrap(saving, {})[0]),
    }));
    const __VLS_107 = __VLS_106({
        modelValue: (form.value.customerName),
        label: "Cliente",
        id: "o-customer",
        error: (fieldErrors.value.customerName),
        disabled: (__VLS_unwrap(saving, {})[0]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_106));
    const __VLS_110 = UiInput;
    // @ts-ignore
    const __VLS_111 = __VLS_asFunctionalComponent1(__VLS_110, new {}({
        // @ts-ignore
        modelValue: (form.value.total),
        // @ts-ignore
        label: "Total (S/)",
        // @ts-ignore
        id: "o-total",
        // @ts-ignore
        type: "number",
        // @ts-ignore
        min: (0),
        // @ts-ignore
        step: "0.01",
        // @ts-ignore
        error: (fieldErrors.value.total),
        // @ts-ignore
        disabled: (__VLS_unwrap(saving, {})[0]),
    }));
    const __VLS_112 = __VLS_111({
        modelValue: (form.value.total),
        label: "Total (S/)",
        id: "o-total",
        type: "number",
        min: (0),
        step: "0.01",
        error: (fieldErrors.value.total),
        disabled: (__VLS_unwrap(saving, {})[0]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_111));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "form-grid__full" },
    });
    /** @type {__VLS_StyleScopedClasses['form-grid__full']} */ ;
    if (formError.value) {
        const __VLS_115 = UiAlert || UiAlert;
        // @ts-ignore
        const __VLS_116 = __VLS_asFunctionalComponent1(__VLS_115, new {}({
            // @ts-ignore
            variant: "error",
        }));
        const __VLS_117 = __VLS_116({
            variant: "error",
        }, ...__VLS_functionalComponentArgsRest(__VLS_116));
        var __VLS_118;
        const { default: __VLS_120 } = __VLS_nonNull(__VLS_118.slots);
        (formError.value);
        // @ts-ignore
        [showForm, form, form, fieldErrors, fieldErrors, saving, saving, formError, formError,];
    }
    {
        const { footer: __VLS_121 } = __VLS_nonNull(__VLS_100.slots);
        const __VLS_122 = UiButton || UiButton;
        // @ts-ignore
        const __VLS_123 = __VLS_asFunctionalComponent1(__VLS_122, new {}({
            // @ts-ignore
            ...{ 'onClick': {} },
            // @ts-ignore
            variant: "secondary",
            // @ts-ignore
            disabled: (__VLS_unwrap(saving, {})[0]),
        }));
        const __VLS_124 = __VLS_123({
            ...{ 'onClick': {} },
            variant: "secondary",
            disabled: (__VLS_unwrap(saving, {})[0]),
        }, ...__VLS_functionalComponentArgsRest(__VLS_123));
        let __VLS_127;
        const __VLS_128 = {
            /** @type {typeof __VLS_127.click} */
            onClick: (closeForm),
        };
        void __VLS_128;
        var __VLS_125;
        var __VLS_126;
        const { default: __VLS_129 } = __VLS_nonNull(__VLS_125.slots);
        // @ts-ignore
        [saving,];
        const __VLS_130 = UiButton || UiButton;
        // @ts-ignore
        const __VLS_131 = __VLS_asFunctionalComponent1(__VLS_130, new {}({
            // @ts-ignore
            type: "submit",
            // @ts-ignore
            form: "order-form",
            // @ts-ignore
            loading: (__VLS_unwrap(saving, {})[0]),
            // @ts-ignore
            disabled: (__VLS_unwrap(saving, {})[0]),
        }));
        const __VLS_132 = __VLS_131({
            type: "submit",
            form: "order-form",
            loading: (__VLS_unwrap(saving, {})[0]),
            disabled: (__VLS_unwrap(saving, {})[0]),
        }, ...__VLS_functionalComponentArgsRest(__VLS_131));
        var __VLS_133;
        const { default: __VLS_135 } = __VLS_nonNull(__VLS_133.slots);
        // @ts-ignore
        [saving, saving,];
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    const __VLS_136 = UiConfirmDialog;
    // @ts-ignore
    const __VLS_137 = __VLS_asFunctionalComponent1(__VLS_136, new {}({
        // @ts-ignore
        ...{ 'onConfirm': {} },
        // @ts-ignore
        ...{ 'onCancel': {} },
        // @ts-ignore
        open: (__VLS_unwrap(confirmOpen, {})[0]),
        // @ts-ignore
        title: "Eliminar pedido",
        // @ts-ignore
        message: (orderToDelete.value ? `¿Eliminar el pedido ${orderToDelete.value.code}? Esta acción no se puede deshacer.` : ''),
        // @ts-ignore
        confirmLabel: "Eliminar",
        // @ts-ignore
        variant: "danger",
        // @ts-ignore
        loading: (__VLS_unwrap(deleting, {})[0]),
    }));
    const __VLS_138 = __VLS_137({
        ...{ 'onConfirm': {} },
        ...{ 'onCancel': {} },
        open: (__VLS_unwrap(confirmOpen, {})[0]),
        title: "Eliminar pedido",
        message: (orderToDelete.value ? `¿Eliminar el pedido ${orderToDelete.value.code}? Esta acción no se puede deshacer.` : ''),
        confirmLabel: "Eliminar",
        variant: "danger",
        loading: (__VLS_unwrap(deleting, {})[0]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_137));
    let __VLS_141;
    const __VLS_142 = {
        /** @type {typeof __VLS_141.confirm} */
        onConfirm: (confirmDelete),
    };
    void __VLS_142;
    const __VLS_143 = {
        /** @type {typeof __VLS_141.cancel} */
        onCancel: (cancelDelete),
    };
    void __VLS_143;
    var __VLS_139;
    var __VLS_140;
    // @ts-ignore
    [confirmOpen, orderToDelete, orderToDelete, deleting,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
