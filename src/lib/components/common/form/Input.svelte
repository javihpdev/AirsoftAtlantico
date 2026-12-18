<script lang="ts">

    type Props = {
        type?: string;
        value?: string;
        placeholder?: string;
        class?: string;
        error?: boolean;
    };

    let { type="text", value=$bindable(""), placeholder="", class: addClass="", error=false }: Props = $props();

</script>


<input
    type={type}
    bind:value={value}
    placeholder={placeholder}
    aria-invalid={error}
    class="text-lg p-3 text-white bg-black/50 backdrop-blur-md placeholder:text-neutral-400 caret-white outline-none border {error ? 'border-red-500' : 'border-transparent'} {addClass}"
/>