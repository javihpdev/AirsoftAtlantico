<script lang="ts">

    let yearCopyright = new Date().getFullYear();

</script>


<footer class="border-t border-white/10 bg-black text-sm text-neutral-400">
    <div class="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10">
        <div class="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <p class="font-semibold tracking-[2px] text-white">
                ASOCIACIÓN DE AIRSOFT <span class="text-[#00ACC9]">DEL ATLÁNTICO</span>
            </p>
            <div class="flex gap-4">
                <a href="https://www.instagram.com/asoairatlan/" target="_blank" rel="noopener noreferrer">
                    <img
                        src="/images/logoInstragram.png"
                        class="w-8 object-contain opacity-80 transition hover:opacity-100"
                        alt="Instagram de la Asociación de Airsoft del Atlántico"
                    />
                </a>
                <a href="https://wa.me/34674957386" target="_blank" rel="noopener noreferrer">
                    <img
                        src="/images/logoWhatsapp.png"
                        class="w-8 object-contain opacity-80 transition hover:opacity-100"
                        alt="WhatsApp de la Asociación de Airsoft del Atlántico"
                    />
                </a>
            </div>
        </div>

        <span class="h-px w-full bg-white/10"></span>

        <div class="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-start md:text-left">
            <p>Copyright © {yearCopyright} Asociación de Airsoft del Atlántico. Todos los derechos reservados.</p>
            <nav aria-label="Información legal" class="flex flex-wrap justify-center gap-x-5 gap-y-2">
                <a href="/PrivacyPolicy" class="hover:text-white">Política de privacidad</a>
                <a href="/TermsOfUse" class="hover:text-white">Aviso legal</a>
                <a href="/CookiePolicy" class="hover:text-white">Política de cookies</a>
            </nav>
        </div>

        <p class="text-center text-xs text-neutral-500 md:text-left">
            Web desarrollada por <a
                href="https://www.javierhpdev.com/"
                target="_blank"
                rel="noopener noreferrer"
                class="underline text-[#00ACC9]"
            >JavierHP</a>
        </p>
    </div>
</footer>
