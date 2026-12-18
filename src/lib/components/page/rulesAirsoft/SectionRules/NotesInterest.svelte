<script lang="ts">
    type Props = {
        class?: string;
        text?: string;
    };

    let { class: addClass = '', text }: Props = $props();   
</script>



<div class="flex text-left items-start p-4 rounded-md bg-purple-500/10 border-l-4 border-purple-400 rounded-r-lg hover:bg-purple-500/20 transition-colors duration-200">
                <span class="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span class="text-neutral-200">{text}</span>
            </div>