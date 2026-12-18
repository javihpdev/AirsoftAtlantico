<script lang="ts">

    type Props = {
        class?: string;
        text?: string;
    };

    let { class: addClass = '', text }: Props = $props();
    
</script>


<div
	class="flex text-left items-start rounded-md rounded-r-lg border-l-4 border-[#00ACC9] bg-cyan-500/10 p-4 transition-colors duration-200 hover:bg-cyan-500/10"
>
	<span class="mt-2 mr-3 h-2 w-2 flex-shrink-0 rounded-full bg-blue-400"></span>
	<span class="text-neutral-200">{text}</span>
</div>