<script lang="ts">
	import { link } from 'svelte-spa-router';
</script>

<div>
	<div class="my-5 pt-sm-5">
		<div class="container">
			<div class="row">
				<div class="col-md-12">
					<div class="text-center">
						<div>
							<div class="row justify-content-center">
								<div class="col-sm-4">
									<div class="error-img">
										<img src="assets/images/404-error.png" alt="" class="img-fluid mx-auto d-block" />
									</div>
								</div>
							</div>
						</div>
						<h2 class="text-uppercase mt-4">404</h2>
						<h5 class="text-uppercase mt-4">找不到页面</h5>
						<div class="mt-5">
							<a use:link class="btn btn-primary waves-effect waves-light" href="/">返回首页</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>
